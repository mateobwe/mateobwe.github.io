/**
 * Minimal Bloch-sphere projection, shared by the server render (static SVG)
 * and the client island (state vector following the pointer). No 3D library.
 *
 * Convention: |ψ⟩ = cos(θ/2)|0⟩ + e^{iφ} sin(θ/2)|1⟩, with
 * x = sinθ cosφ, y = sinθ sinφ, z = cosθ  (|0⟩ = north pole).
 */
export const VIEW = {
  size: 320,
  radius: 120,
  /** camera azimuth (rad): rotates the sphere around z */
  azimuth: (-35 * Math.PI) / 180,
  /** camera elevation (rad): how much we look from above */
  elevation: (18 * Math.PI) / 180,
};

export type Vec3 = { x: number; y: number; z: number };
export type Screen = { sx: number; sy: number; depth: number };

const c = VIEW.size / 2;

export function project({ x, y, z }: Vec3): Screen {
  const { azimuth: a, elevation: e, radius: r } = VIEW;
  const x1 = x * Math.cos(a) - y * Math.sin(a);
  const y1 = x * Math.sin(a) + y * Math.cos(a);
  const up = z * Math.cos(e) - y1 * Math.sin(e);
  const depth = y1 * Math.cos(e) + z * Math.sin(e);
  return { sx: c + r * x1, sy: c - r * up, depth };
}

/** Inverse of `project` restricted to the visible hemisphere: screen point → unit vector. */
export function unproject(sx: number, sy: number): Vec3 {
  const { azimuth: a, elevation: e, radius: r } = VIEW;
  let px = (sx - c) / r;
  let pu = (c - sy) / r;
  const n = Math.hypot(px, pu);
  if (n > 1) {
    px /= n;
    pu /= n;
  }
  const d = Math.sqrt(Math.max(0, 1 - px * px - pu * pu));
  const z = pu * Math.cos(e) + d * Math.sin(e);
  const y1 = d * Math.cos(e) - pu * Math.sin(e);
  return { x: px * Math.cos(a) + y1 * Math.sin(a), y: -px * Math.sin(a) + y1 * Math.cos(a), z };
}

export function fromAngles(theta: number, phi: number): Vec3 {
  return { x: Math.sin(theta) * Math.cos(phi), y: Math.sin(theta) * Math.sin(phi), z: Math.cos(theta) };
}

export function toAngles({ x, y, z }: Vec3): { theta: number; phi: number } {
  const theta = Math.acos(Math.max(-1, Math.min(1, z)));
  let phi = Math.atan2(y, x);
  if (phi < 0) phi += 2 * Math.PI;
  return { theta, phi };
}

/** SVG path for a great circle given by a parametrisation; back half (depth<0) and front half split. */
export function circlePaths(param: (t: number) => Vec3, steps = 96): { front: string; back: string } {
  let front = '';
  let back = '';
  let prev: Screen | null = null;
  for (let i = 0; i <= steps; i++) {
    const p = project(param((i / steps) * 2 * Math.PI));
    if (prev) {
      const seg = `M${prev.sx.toFixed(2)} ${prev.sy.toFixed(2)}L${p.sx.toFixed(2)} ${p.sy.toFixed(2)}`;
      if ((prev.depth + p.depth) / 2 >= 0) front += seg;
      else back += seg;
    }
    prev = p;
  }
  return { front, back };
}

/** Formats the state amplitudes for display, e.g. "0.92|0⟩ + e^{i·1.05}0.38|1⟩". */
export function formatState(theta: number, phi: number): { a: string; b: string; phase: string } {
  return {
    a: Math.cos(theta / 2).toFixed(2),
    b: Math.sin(theta / 2).toFixed(2),
    phase: phi.toFixed(2),
  };
}
