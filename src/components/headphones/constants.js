/** SVG coordinate space — padded to fit exploded parts without clipping. */
export const HEADPHONE_SVG_VIEWBOX = '-130 -110 660 580';

export const HEADPHONE_PERSPECTIVE_PX = 1600;

/** Pixel offsets applied to each part at full explode (t = 1). */
export const EXPLODE_OFFSETS = {
  bandY: -48,
  cupX: 62,
  cupY: 26,
  armX: 30,
  armY: 10,
  driverX: 82,
  driverY: 30,
  ancY: 16,
};

/** Scene scale shrinks as parts spread apart and as rotation increases. */
export const SCENE_SCALE_CONFIG = {
  explodeStart: 0.98,
  explodeShrink: 0.14,
  maxRotationDeg: 70,
  rotationShrink: 0.08,
};
