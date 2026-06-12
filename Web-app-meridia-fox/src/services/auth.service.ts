import client from './client';
import type { User } from '../types';

/** Normalize raw backend user payload to the frontend `User` shape. */
export function normalizeUser(u: Record<string, any>): User {
  return {
    id: u.id,
    username: u.username,
    email: u.email,
    displayName: u.displayName || u.username,
    city: u.city || 'Ciudad de México',
    xp: u.xp || 0,
    totalXp: u.totalXp || u.xp || 0,
    level: Math.floor((u.totalXp || u.xp || 0) / 500) + 1,
    streak: u.currentStreak || 0,
    walletAddress: u.walletAddress || u.stellarPublicKey || '',
    externalWalletAddress: u.externalWalletAddress || null,
    walletType: u.walletType || 'custodial',
    character: u.character || 'chima',
    xlmEarned: u.xlmEarned || 0,
    lessonsCompleted: u.lessonsCompleted || 0,
    nftCertificates: u.nftCertificates || [],
    role: (u.role as User['role']) || 'user',
    plan: (u.plan as User['plan']) || 'free',
    isFirstLogin: u.isFirstLogin ?? true,
    companion: u.companion || null,
    avatarType: u.avatarType || null,
  };
}

export const authService = {
  login: async (email: string, password: string) => {
    const res = await client.post('/auth/login', { email, password });
    return { token: res.data.access_token as string, user: normalizeUser(res.data.user) };
  },

  register: async (username: string, email: string, password: string, city: string, dateOfBirth?: string) => {
    const res = await client.post('/auth/register', { username, email, password, city, dateOfBirth });
    return { token: res.data.access_token as string, user: normalizeUser(res.data.user) };
  },

  getProfile: async () => {
    const res = await client.get('/users/me');
    return normalizeUser(res.data);
  },

  setupUser: async (companion: string, avatarType: string) => {
    const res = await client.patch('/users/me/setup', { companion, avatarType });
    return res.data;
  },

  upgradePlan: async (plan: User['plan']) => {
    const res = await client.patch('/users/me/upgrade', { plan });
    return res.data;
  },
};
