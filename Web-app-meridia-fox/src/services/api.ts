/**
 * Backward-compatible re-export facade.
 *
 * Existing code imports `apiService` from here and keeps working.
 * New code should import directly from the domain services:
 *   import { authService }         from './services/auth.service';
 *   import { chaptersService }     from './services/chapters.service';
 *   import { podiumService }       from './services/podium.service';
 *   import { certificatesService } from './services/certificates.service';
 *   import { walletService }       from './services/wallet.service';
 */

export { default } from './client';
export { normalizeUser } from './auth.service';
export type { QuestionFormItem } from './chapters.service';

import { authService }         from './auth.service';
import { chaptersService }     from './chapters.service';
import { podiumService }       from './podium.service';
import { certificatesService } from './certificates.service';
import { walletService }       from './wallet.service';
import client from './client';

export const apiService = {
  // ── Auth ──────────────────────────────────────────────────────────────────
  login:          authService.login,
  register:       authService.register,
  getProfile:     authService.getProfile,
  setupUser:      authService.setupUser,
  upgradePlan:    authService.upgradePlan,

  // ── Legacy lessons ────────────────────────────────────────────────────────
  getModules: async () => (await client.get('/lessons/modules')).data,
  getLessons: async () => (await client.get('/lessons')).data,
  getLesson:  async (id: string) => (await client.get(`/lessons/${id}`)).data,
  getQuiz:    async (id: string) => (await client.get(`/lessons/${id}/quiz`)).data,
  submitQuiz: async (id: string, answers: { questionId: string; selectedIndex: number }[]) =>
    (await client.post(`/lessons/${id}/quiz/submit`, { answers })).data,

  // ── Chapters ──────────────────────────────────────────────────────────────
  getChapters:           chaptersService.getAll,
  getChapter:            chaptersService.getById,
  getChapterWithProgress:chaptersService.getWithProgress,
  getChapterCompletion:  chaptersService.getCompletion,
  getModuleContent:      chaptersService.getModuleContent,
  completeInfoModule:    chaptersService.completeInfoModule,
  updateVideoProgress:   chaptersService.updateVideoProgress,
  getChapterQuiz:        chaptersService.getQuiz,
  submitChapterQuiz:     chaptersService.submitQuiz,
  reportQuizAbandon:     chaptersService.reportQuizAbandon,
  unlockFinalExam:       chaptersService.unlockFinalExam,

  // ── Admin ─────────────────────────────────────────────────────────────────
  adminGetChapters:           chaptersService.adminGetAll,
  adminCreateChapter:         chaptersService.adminCreate,
  adminUpdateChapter:         chaptersService.adminUpdate,
  adminUpdateModule:          chaptersService.adminUpdateModule,
  adminTogglePublish:         chaptersService.adminTogglePublish,
  adminReleaseThisWeek:       chaptersService.adminReleaseThisWeek,
  adminSetReleaseWeek:        chaptersService.adminSetReleaseWeek,
  adminDeleteChapter:         chaptersService.adminDelete,
  adminGetModuleQuestions:    chaptersService.adminGetModuleQuestions,
  adminReplaceModuleQuestions:chaptersService.adminReplaceModuleQuestions,

  // ── Podium ────────────────────────────────────────────────────────────────
  getLeaderboard:      podiumService.getGlobal,
  getWeeklyPodium:     podiumService.getWeekly,
  getCityLeaderboard:  podiumService.getByCity,
  getPodiumNfts:       podiumService.getNfts,
  demoPodiumDistribute:podiumService.demoDistribute,

  // ── Rewards ───────────────────────────────────────────────────────────────
  getRewardHistory: walletService.getRewardHistory,
  getTotalRewards:  walletService.getTotalRewards,

  // ── Certificates ──────────────────────────────────────────────────────────
  getCertificates:   certificatesService.getAll,
  issueCertificate:  certificatesService.issue,
  storeCertificate:  certificatesService.store,
  verifyCertificate: certificatesService.verify,

  // ── Wallet ────────────────────────────────────────────────────────────────
  getWalletBalance:         walletService.getBalance,
  connectWallet:            walletService.connect,
  disconnectWallet:         walletService.disconnect,
  withdrawToExternal:       walletService.withdrawToExternal,
  exportSecretKey:          walletService.exportSecretKey,
  submitSignedTransaction:  walletService.submitSignedTransaction,
  buildUnsignedTransaction: walletService.buildUnsignedTransaction,

  // ── Legacy ────────────────────────────────────────────────────────────────
  getRankings: async () => (await client.get('/rankings')).data,
};
