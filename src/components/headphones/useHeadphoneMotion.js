import { useSpring, useTransform } from 'framer-motion';
import { useEffect } from 'react';
import { SCROLL_SPRING } from '../../constants/motion';
import { HEADPHONE_SCROLL_KEYFRAMES } from '../../data/experience';
import {
  EXPLODE_OFFSETS,
  SCENE_SCALE_CONFIG,
} from './constants';

function useMotionSource(value, motionValue) {
  const spring = useSpring(motionValue ?? value, SCROLL_SPRING);

  useEffect(() => {
    if (motionValue) return;
    spring.set(value);
  }, [value, motionValue, spring]);

  return spring;
}

function lerpOffset(motionValue, offset) {
  return useTransform(motionValue, [0, 1], [0, offset]);
}

function computeSceneScale(explode, rotation) {
  const { explodeStart, explodeShrink, maxRotationDeg, rotationShrink } = SCENE_SCALE_CONFIG;
  const explodeScale = explodeStart - explode * explodeShrink;
  const rotationScale = 1 - (Math.min(Math.abs(rotation), maxRotationDeg) / maxRotationDeg) * rotationShrink;
  return explodeScale * rotationScale;
}

/** Maps explode progress (0–1) to per-part SVG offsets and scene scale. */
export function useExplodeTransforms(explodeMotion, rotationMotion, explode = 0, rotation = 0) {
  const explodeSpring = useMotionSource(explode, explodeMotion);
  const rotationSpring = useMotionSource(rotation, rotationMotion);
  const offsets = EXPLODE_OFFSETS;

  return {
    explodeSpring,
    rotationSpring,
    bandY: lerpOffset(explodeSpring, offsets.bandY),
    leftCupX: lerpOffset(explodeSpring, -offsets.cupX),
    leftCupY: lerpOffset(explodeSpring, offsets.cupY),
    rightCupX: lerpOffset(explodeSpring, offsets.cupX),
    rightCupY: lerpOffset(explodeSpring, offsets.cupY),
    leftArmX: lerpOffset(explodeSpring, -offsets.armX),
    leftArmY: lerpOffset(explodeSpring, offsets.armY),
    rightArmX: lerpOffset(explodeSpring, offsets.armX),
    rightArmY: lerpOffset(explodeSpring, offsets.armY),
    leftDriverX: lerpOffset(explodeSpring, -offsets.driverX),
    leftDriverY: lerpOffset(explodeSpring, offsets.driverY),
    rightDriverX: lerpOffset(explodeSpring, offsets.driverX),
    rightDriverY: lerpOffset(explodeSpring, offsets.driverY),
    ancY: lerpOffset(explodeSpring, offsets.ancY),
    sceneScale: useTransform([explodeSpring, rotationSpring], ([t, r]) => computeSceneScale(t, r)),
    driverOpacity: useTransform(explodeSpring, [0.2, 0.75], [0, 1]),
    ancOpacity: useTransform(explodeSpring, [0.45, 0.9], [0, 1]),
    lineOpacity: useTransform(explodeSpring, [0.15, 0.55], [0, 0.45]),
    innerCupOpacity: useTransform(explodeSpring, [0, 0.6], [0.55, 0.15]),
    rotY: useTransform(rotationSpring, (r) => `rotateY(${r}deg)`),
    rotX: useTransform(rotationSpring, (r) => `rotateX(${Math.abs(r) * 0.08}deg)`),
  };
}

/** Maps section scroll progress to headphone rotation and explode amount. */
export function useHeadphoneScrollTransforms(scrollProgress) {
  const { rotation, explode } = HEADPHONE_SCROLL_KEYFRAMES;

  return {
    rotation: useTransform(scrollProgress, rotation.progress, rotation.values),
    explode: useTransform(scrollProgress, explode.progress, explode.values),
  };
}
