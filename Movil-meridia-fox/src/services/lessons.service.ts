import client from "./client";

const USE_MOCK = true;

export const lessonsService = {
  getModules: async () => {
    if (USE_MOCK) {
      const { MODULES } = await import("../data/mockData");
      return MODULES;
    }
    const res = await client.get("/lessons/modules");
    return res.data;
  },

  getLessons: async (moduleId: string) => {
    if (USE_MOCK) {
      const { LESSONS } = await import("../data/mockData");
      return (LESSONS as Record<string, unknown[]>)[moduleId] || [];
    }
    const res = await client.get(`/lessons/${moduleId}`);
    return res.data;
  },

  completeLesson: async (lessonId: string, score: number) => {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 500));
      return {
        xpAwarded: 100,
        xlmAwarded: score === 100 ? 0.55 : 0.5,
        nftMinted: score === 100,
      };
    }
    const res = await client.post(`/lessons/${lessonId}/complete`, { score });
    return res.data;
  },
};
