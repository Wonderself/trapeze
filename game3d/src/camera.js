// Presentation only: preserve the fitted aim, yaw, FOV and receiver envelope.
// A 16.28% radial retreat makes the body about 14% smaller in screen space.
// Both endpoints of the focus-to-camera vector scale together, so this adds
// breathing room without introducing a tilt or a new camera-motion curve.
export const PLAY_CAMERA_DISTANCE_SCALE = 1 / .86;
export function retreatPlayCameraFrame(frame) {
  frame.position.sub(frame.focus).multiplyScalar(PLAY_CAMERA_DISTANCE_SCALE).add(frame.focus);
  return frame;
}
