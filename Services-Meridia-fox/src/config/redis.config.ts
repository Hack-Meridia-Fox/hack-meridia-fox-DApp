import { CacheModuleOptions } from '@nestjs/cache-manager';

export const redisConfig: CacheModuleOptions = {
  ttl: 300,
};

export const CacheTTL = {
  CHAPTERS: 300,      // 5 minutes
  LEADERBOARD: 120,   // 2 minutes
  CERTIFICATE: 600,   // 10 minutes
};

export const CacheKeys = {
  CHAPTERS_LIST: 'chapters:published',
  GLOBAL_LEADERBOARD: 'podium:global',
  WEEKLY_LEADERBOARD: 'podium:weekly',
  CERTIFICATE: (userId: string) => `certificate:${userId}`,
};
