import client from "./client";

const USE_MOCK = true;

export const quizService = {
  getQuiz: async (lessonId: string) => {
    if (USE_MOCK) {
      const { QUIZZES } = await import("../data/mockData");
      return (QUIZZES as Record<string, unknown>)[lessonId] || null;
    }
    const res = await client.get(`/quiz/${lessonId}`);
    return res.data;
  },
};
