export default function(api) {
  // Install globally visible skill effects for callbacks in other classic scripts.
  const shockFallback = (x, z, color, radius, duration) => {
    try {
      if (typeof ring === 'function') ring(x, z, radius, color);
      if (typeof flare === 'function') flare(x, 1.2, z, Math.max(3, radius * 0.8), color, 0.25);
    } catch (error) {
      console.warn('[MECH SMASH] shock fallback:', error);
    }
  };
  const domeFallback = (x, z, color, radius, duration) => {
    try {
      if (typeof ring === 'function') {
        ring(x, z, radius * 0.65, color);
        ring(x, z, radius, color);
      }
      if (typeof flare === 'function') flare(x, 1.5, z, Math.max(4, radius * 0.55), color, 0.3);
    } catch (error) {
      console.warn('[MECH SMASH] dome fallback:', error);
    }
  };
  if (typeof window.shock !== 'function') window.shock = shockFallback;
  if (typeof window.dome !== 'function') window.dome = domeFallback;
  api?.notify?.('ติดตั้งตัวเชื่อมเอฟเฟกต์สกิลแล้ว');
}