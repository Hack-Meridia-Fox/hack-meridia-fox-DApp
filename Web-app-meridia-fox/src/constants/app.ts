/** App-wide constants. Import from here — never use magic strings/numbers inline. */

export const APP_NAME = 'Meridia-Fox';
export const APP_VERSION = '1.0.0';

/** Local-storage key for persisted auth state */
export const AUTH_STORAGE_KEY = 'meridia-fox-auth';

/** XP required per level (e.g. level 2 needs 500 XP) */
export const XP_PER_LEVEL = 500;

/** Character image base path */
export const CHARACTER_BASE_PATH = '/characters';

/** Available companion keys */
export const COMPANIONS = ['chima', 'alli', 'xollo'] as const;
export type Companion = (typeof COMPANIONS)[number];

/** Avatar type keys */
export const AVATAR_TYPES = ['mariachi_hombre', 'mariachi_mujer'] as const;
export type AvatarType = (typeof AVATAR_TYPES)[number];
