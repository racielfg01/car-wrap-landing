export interface HeroStep {
  /** Scroll progress window [start, end) that this step owns. */
  range: [number, number];
  /** Fraction of the clip the video must lock onto while this step is active. */
  key: number;
}

/**
 * The hero story is exactly 5 steps, each mapped to a slice of scroll progress
 * and a key frame of the clip: Título, Speed, Quality, Materials, CTA.
 * Windows are contiguous and cover [0, 1] so every scroll position has a step.
 */
export const HERO_STEPS: HeroStep[] = [
  { range: [0.0, 0.2], key: 0.06 },
  { range: [0.2, 0.4], key: 0.3 },
  { range: [0.4, 0.6], key: 0.5 },
  { range: [0.6, 0.8], key: 0.7 },
  { range: [0.8, 1.0], key: 0.96 },
];

export function stepForProgress(v: number): number {
  for (let i = 0; i < HERO_STEPS.length; i++) {
    const [s, e] = HERO_STEPS[i].range;
    if (v >= s && v < e) return i;
  }
  return HERO_STEPS.length - 1;
}