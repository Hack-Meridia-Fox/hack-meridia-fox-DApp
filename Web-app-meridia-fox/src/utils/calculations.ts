import { XP_PER_LEVEL } from '../constants/app';

/** Compute level from total XP. */
export function xpToLevel(totalXp: number): number {
  return Math.floor(totalXp / XP_PER_LEVEL) + 1;
}

/** XP required to reach the next level. */
export function xpForNextLevel(level: number): number {
  return level * XP_PER_LEVEL;
}

/** Progress (0–100) towards the next level. */
export function xpLevelProgress(totalXp: number): number {
  return ((totalXp % XP_PER_LEVEL) / XP_PER_LEVEL) * 100;
}
