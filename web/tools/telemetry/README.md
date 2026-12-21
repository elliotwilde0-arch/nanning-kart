# 练圈 1.5.0  ·  遥测与轮胎参数

双击 Analyze.cmd 运行附带的 ACFL 示例。分析自己的圈时，在游戏设置的遥测复盘页打开遥测记录，驾驶后暂停，选择要分析的圈或当前段，点击「导出 CSV」。把 CSV 拖到 Analyze.cmd 上。工具在 CSV 旁生成同名 -report 文件夹，重跑会更新报告。跨电脑使用时安装 Python 3.12，运行以下命令。

    python -m pip install -r requirements.txt
    python analyze.py acfl13.csv

analysis.csv 包含每个连续段的速度、踏板、积分里程和平滑后求导的纵向加速度。程序在复位、非递增时间或超过 250 毫秒的间隔处断开，不把瞬移计入里程。report.json 包含极速、均速、刹车和全油时间占比、95 分位载荷及拟合诊断。可选 --out 指定独立输出目录。

## 参数标定

当前模型按轴计算等效侧向加速度，单位 m/s²。前后轴分别使用 frontB、rearB，shape 控制峰值后的回落，grip 是峰值倍率。基础上限 14.8 m/s²，scale 包含路面、载荷和联合滑移调整。

    ay = 14.8 * grip * scale * sin(shape * atan(B * slip_rad))

SciPy 用稳健最小二乘拟合前 80% 的合格样本，在后 20% 检查误差。采样不足、参数触及边界、不可辨识或验证误差过大时跳过候选。旧 CSV 仍可分析基础指标。acfl13.csv 来自自动驾驶仿真，可用 node test-laps.mjs acfl13.csv 重新生成。

游戏导出的前后轴响应来自游戏自身，只能检查模型一致性。实车标定需提供同步的独立测量或估计，至少包括 time_s、speed_kmh、brake、throttle、front_slip_rad、rear_slip_rad、front_scale、rear_scale、front_ay_mps2 和 rear_ay_mps2。侧偏角用弧度，正值指向车身局部 +X，轴响应按各自等效质量归一化。不要把整车横向 G 直接当成分轴响应。每次只拟合同一车型和轮胎组合，另取独立圈验证。

人工审核后可把 report.json 的四个候选值填入 web/src/tire-params.json，保留刚性轴拖曳系数 scrub。该文件目前为五车共享。先运行 npm test，确认各车型的刹车、过弯和计时，再重新构建。工具不会自动覆盖游戏参数。
