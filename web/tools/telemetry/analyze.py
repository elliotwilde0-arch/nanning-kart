"""Nanning telemetry analysis. All calculations use SI units except speed_kmh."""
import argparse
import csv
import json
from pathlib import Path
import numpy as np
from scipy.optimize import least_squares
from scipy.signal import savgol_filter

def analyze(path, out):
    data=np.genfromtxt(path,delimiter=',',names=True,dtype=float,encoding='utf-8-sig',ndmin=1)
    names=set(data.dtype.names)
    if len(data)<3 or not {'time_s','speed_kmh','brake','throttle'}<=names:
        raise ValueError('需要至少三个样本和 time_s、speed_kmh、brake、throttle 字段')
    t=data['time_s']
    v=data['speed_kmh']/3.6
    if not np.isfinite([t,v,data['brake'],data['throttle']]).all():
        raise ValueError('时间、车速或踏板字段含空值')
    dt=np.diff(t,prepend=t[0])
    breaks=(dt<=0)|(dt>.25)
    if 'segment_start' in names: breaks|=data['segment_start']>0
    dt[breaks]=0
    if not dt.sum(): raise ValueError('没有连续采样区间')
    acc=np.full_like(t,np.nan)
    cuts=np.r_[np.flatnonzero(breaks),len(t)]
    for l,r in zip(cuts,cuts[1:]):
        if r-l<3:continue
        size=min(9,(r-l-1)//2*2+1)
        smooth=savgol_filter(v[l:r],size,2)
        acc[l:r]=np.gradient(smooth,t[l:r])
    valid=np.isfinite(acc)&(v>4)
    if not np.any(valid):valid=np.isfinite(acc)
    travel=np.cumsum(.5*dt*(v+np.roll(v,1)))
    summary={'样本数':len(t),'连续段数':len(cuts)-1,'时长_s':round(float(dt.sum()),3),
        '积分里程_m':round(float(travel[-1]),1),'极速_kmh':round(float(v.max()*3.6),2),
        '平均速度_kmh':round(float(3.6*travel[-1]/dt.sum()),2),
        '刹车时间占比':round(float(dt[data['brake']>.12].sum()/dt.sum()),4),
        '全油时间占比':round(float(dt[data['throttle']>.95].sum()/dt.sum()),4)}
    if valid.any():summary['纵向加速度P05_P95_mps2']=np.percentile(acc[valid],[5,95]).round(3).tolist()
    for key in ['lat_g','unload','axle_drag_mps2','front_slip_rad','rear_slip_rad']:
        if key in names and np.isfinite(data[key]).any():
            summary[key+'_abs_P95']=round(float(np.nanpercentile(abs(data[key]),95)),5)
    out.mkdir(exist_ok=True,parents=True)
    with (out/'analysis.csv').open('w',newline='',encoding='utf-8-sig') as fp:
        w=csv.writer(fp)
        w.writerow(['segment','time_s','distance_m','speed_kmh','accel_mps2','throttle','brake'])
        for i,seg in enumerate(np.cumsum(breaks)):
            w.writerow([seg,t[i],round(travel[i],3),data['speed_kmh'][i],round(acc[i],4) if np.isfinite(acc[i]) else '',data['throttle'][i],data['brake'][i]])
    return data,summary

def fit(d):
    # Per-axle equivalent accelerations, before low-speed blending, in m/s².
    fields=['front_slip_rad','rear_slip_rad','front_scale','rear_scale','front_ay_mps2','rear_ay_mps2']
    if not set(fields)<=set(d.dtype.names):return None,'旧 CSV 缺少分轴数据，仅输出分析。'
    x=np.stack([d[k] for k in fields],axis=1)
    x=x[np.isfinite(x).all(axis=1)&(d['speed_kmh']>25)&(x[:,2:4].min(axis=1)>.4)]
    if len(x)<150 or np.min(np.percentile(abs(x[:,:2]),95,axis=0))<.018:
        return None,'有效转弯数据不足，请增加左右弯和不同载荷样本。'
    train,check=np.split(x,[int(.8*len(x))])
    def residual(p,rows):
        front,rear,shape,grip=p
        y=14.8*grip*rows[:,2:4]*np.sin(shape*np.arctan(rows[:,:2]*[front,rear]))
        return (y-rows[:,4:]).ravel()
    result=least_squares(residual,[30,30,1.45,1],bounds=([12,12,1.1,.7],[65,65,1.8,1.3]),
                         args=(train,),x_scale='jac',loss='soft_l1',f_scale=.25)
    if not result.success or np.linalg.cond(result.jac)>1e5 or result.active_mask.any():
        return None,'参数不可辨识或触及边界，未生成候选。'
    score=float(np.sqrt(np.mean(residual(result.x,check)**2)))
    if score>1.5:return None,'留出集误差较大，未生成候选。'
    params=dict(zip(['frontB','rearB','shape','grip'],result.x.round(5).tolist()))
    return params,{'训练样本':len(train),'验证样本':len(check),'留出集RMSE_mps2':round(score,6)}

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('csv',type=Path)
    parser.add_argument('--out',type=Path)
    args=parser.parse_args()
    out=args.out or args.csv.with_name(args.csv.stem+'-report')
    d,report=analyze(args.csv,out)
    params,report['拟合诊断']=fit(d)
    report['候选参数']=params
    if params:
        report['用途']='仅供人工核验，游戏导出数据只能验证模型一致性，不能证明实车精度。'
    text=json.dumps(report,ensure_ascii=False,indent=2,allow_nan=False)
    (out/'report.json').write_text(text,encoding='utf-8')
    print(text)
