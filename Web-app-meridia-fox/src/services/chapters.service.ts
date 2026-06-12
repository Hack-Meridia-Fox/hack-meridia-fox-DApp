import client from './client';

export interface QuestionFormItem {
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export const chaptersService = {
  // ── Public ────────────────────────────────────────────────────────────────
  getAll: async () => {
    const res = await client.get('/chapters');
    return res.data;
  },

  getById: async (id: string) => {
    const res = await client.get(`/chapters/${id}`);
    return res.data;
  },

  getWithProgress: async (id: string) => {
    const res = await client.get(`/chapters/${id}/progress`);
    return res.data;
  },

  getCompletion: async (id: string) => {
    const res = await client.get(`/chapters/${id}/completion`);
    return res.data;
  },

  // ── Modules ───────────────────────────────────────────────────────────────
  getModuleContent: async (moduleId: string) => {
    const res = await client.get(`/chapters/modules/${moduleId}/content`);
    return res.data;
  },

  completeInfoModule: async (moduleId: string) => {
    const res = await client.post(`/chapters/modules/${moduleId}/complete-info`);
    return res.data;
  },

  updateVideoProgress: async (moduleId: string, percent: number) => {
    const res = await client.post(`/chapters/modules/${moduleId}/video-progress`, { percent });
    return res.data;
  },

  // ── Quiz ──────────────────────────────────────────────────────────────────
  getQuiz: async (moduleId: string) => {
    const res = await client.get(`/chapters/modules/${moduleId}/quiz`);
    return res.data;
  },

  submitQuiz: async (moduleId: string, answers: { questionId: string; selectedIndex: number }[]) => {
    const res = await client.post(`/chapters/modules/${moduleId}/quiz/submit`, { answers });
    return res.data;
  },

  reportQuizAbandon: async (moduleId: string, reason: string) => {
    const res = await client.post(`/chapters/modules/${moduleId}/quiz/abandon`, { reason });
    return res.data;
  },

  unlockFinalExam: async (chapterId: string) => {
    const res = await client.post(`/chapters/${chapterId}/unlock-exam`);
    return res.data;
  },

  // ── Admin ─────────────────────────────────────────────────────────────────
  adminGetAll: async () => {
    const res = await client.get('/chapters/admin/all');
    return res.data;
  },

  adminCreate: async (data: Record<string, unknown>) => {
    const res = await client.post('/chapters', data);
    return res.data;
  },

  adminUpdate: async (id: string, data: Record<string, unknown>) => {
    const res = await client.patch(`/chapters/${id}`, data);
    return res.data;
  },

  adminUpdateModule: async (moduleId: string, data: Record<string, unknown>) => {
    const res = await client.patch(`/chapters/modules/${moduleId}`, data);
    return res.data;
  },

  adminTogglePublish: async (id: string) => {
    const res = await client.patch(`/chapters/${id}/publish`);
    return res.data;
  },

  adminReleaseThisWeek: async (id: string) => {
    const res = await client.patch(`/chapters/${id}/release`);
    return res.data;
  },

  adminSetReleaseWeek: async (id: string, week: string) => {
    const res = await client.patch(`/chapters/${id}/release-week`, { week });
    return res.data;
  },

  adminDelete: async (id: string) => {
    await client.delete(`/chapters/${id}`);
  },

  adminGetModuleQuestions: async (moduleId: string) => {
    const res = await client.get(`/chapters/modules/${moduleId}/questions`);
    return res.data;
  },

  adminReplaceModuleQuestions: async (moduleId: string, questions: QuestionFormItem[]) => {
    const res = await client.put(`/chapters/modules/${moduleId}/questions`, { questions });
    return res.data;
  },
};
