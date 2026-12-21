// 全局配置：赛道标识、物理步长、卡丁车参数与表面系数。
// 表面系数取自 source/v8.2.0/release/content/tracks/nanning_kart_v8.2.0/data/surfaces.ini（FRICTION / DAMPING / IS_VALID_TRACK）。
// 车辆动力来自自有/已授权 mod KART240701/reg_otk_kz（Tony Kart OTK KZ）：
//   data/engine.ini (LIMITER=14000, MINIMUM=2000) · data/power.lut (Nm@rpm) · data/drivetrain.ini (6 挡齿比/终传/换挡 130/140 ms)
//   data/tyres.ini (RADIUS=0.139) · data/car.ini (TOTALMASS=145) · data/brakes.ini；CdA 0.715 为对齐 AC 实测 130.3 km/h 的估算值。
export const CONFIG = {
  trackId: 'nanning_kart_v8.2.0',
  storageKey: 'nk_ta_v1:nanning_kart_v8.2.0:phys5',
  physicsHz: 240,
  maxFrameDt: 0.05,
  kart: {
    // ---- 车体 ----
    mass: 145,            // kg（car.ini TOTALMASS）
    wheelbase: 1.05,      // m（suspensions.ini WHEELBASE）
    trackWidth: 1.30,     // m
    wheelRadius: 0.139,   // m（tyres.ini RADIUS）
    // ---- 动力（6 挡序列式，自动离合/自动升挡，同 AC AUTO_SHIFTER 口径）----
    gears: [4.149, 3.5, 3.1, 2.7, 2.149, 1.8],   // drivetrain.ini GEAR_1..6
    finalDrive: 2.7,
    reverseRatio: -2.298,
    torqueLut: [           // power.lut 线性插值：rpm → Nm
      [0, 0], [1000, 5], [6000, 11], [8500, 15], [10500, 17],
      [12000, 18], [13200, 20], [14400, 14], [15700, 6], [16500, 5],
    ],
    idleRpm: 3000,
    launchRpm: 8000,       // 低速离合打滑时的等效起步转速
    limiterRpm: 14000,     // engine.ini LIMITER
    shiftUpRpm: 13400,     // 自动升挡阈值（AUTO_SHIFTER.UP=14000 前留保护余量）
    shiftDownRpm: 9500,    // 自动降挡阈值
    downshiftCoastRpm: 8000,
    shiftUpTime: 0.13,     // drivetrain.ini CHANGE_UP_TIME=130 ms
    shiftDownTime: 0.14,   // CHANGE_DN_TIME=140 ms
    driveEfficiency: 0.92, // 传动效率（估算）
    coastTorqueRef: 4.0,   // engine.ini COAST_REF.TORQUE（Nm@12500）
    coastRpmRef: 12500,
    // ---- 阻力 ----
    tractionAccel: 11.0,   // m/s^2 低速牵引上限
    cdA: 0.715,            // m^2 估算：按 AC 实测最高 130.3 km/h 校准
    airDensity: 1.2,
    crr: 0.015,            // ROAD 滚阻系数
    // ---- 转向 / 制动 ----
    brakeDecel: 8.4,      // m/s^2
    latGripAccel: 14.8,    // m/s^2 ROAD 横向抓地上限（v7：12.2→14.8，改善“推头转向不足”，持续横向约 1.4g）
    steerAssist: 0.95,     // 满舵横向预算占比（v7：0.82→0.95）
    maxSteer: (28 * Math.PI) / 180,
    steerBuildRate: 7.5,   // 1/s 满舵建立（v7：5.5→7.5，转向上手更快）
    steerReturnRate: 10.0, // 1/s 回正（v7：8→10）
    reverseMaxSpeed: 8 / 3.6,
    reverseAccel: 2.5,
    reverseHoldTime: 0.35, // 停稳后按住刹车多久进入倒车
    bodyRadius: 0.42,      // 前后两个碰撞圆半径
    bodyCircleOffset: 0.45,
  },
  // 21 个定位点中用于玩法的出生点（见 docs/玩法设计-v1.md 3.2）
  spawnMatrix: 'AC_HOTLAP_START_0',
  gateKeys: ['AC_TIME_0', 'AC_TIME_1', 'AC_TIME_2'],
  surfaces: {
    ROAD:     { key: 'ROAD',     friction: 0.99, damping: 0.003, valid: true,  drivable: true },
    CONCRETE: { key: 'CONCRETE', friction: 0.96, damping: 0.005, valid: true,  drivable: true },
    PIT:      { key: 'PIT',      friction: 0.96, damping: 0.005, valid: true,  drivable: true, pitLane: true },
    KERB:     { key: 'KERB',     friction: 0.97, damping: 0.015, valid: false, drivable: true, rumble: true },
    RUMBLE:   { key: 'RUMBLE',   friction: 0.93, damping: 0.007, valid: false, drivable: true, rumble: true },
    GRASS:    { key: 'GRASS',    friction: 0.67, damping: 0.065, valid: false, drivable: true, rough: true },
    RUNOFF:   { key: 'RUNOFF',   friction: 0.88, damping: 0.014, valid: false, drivable: true, rough: true },
    WALL:     { key: 'WALL',     friction: 0.50, damping: 0.0,   valid: false, drivable: false, solid: true },
  },
};

export const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);

/** power.lut 线性插值：rpm → 扭矩 Nm */
export function torqueAt(rpm, lut = CONFIG.kart.torqueLut) {
  if (rpm <= lut[0][0]) return lut[0][1];
  for (let i = 1; i < lut.length; i++) {
    if (rpm <= lut[i][0]) {
      const [r0, t0] = lut[i - 1], [r1, t1] = lut[i];
      return t0 + ((t1 - t0) * (rpm - r0)) / (r1 - r0);
    }
  }
  return lut[lut.length - 1][1];
}

