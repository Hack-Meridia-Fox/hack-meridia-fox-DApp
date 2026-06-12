import client from "./client";

const USE_MOCK = true;

export const profileService = {
  getCertificates: async () => {
    if (USE_MOCK) {
      const { CERTIFICATES } = await import("../data/mockData");
      return CERTIFICATES;
    }
    const res = await client.get("/profile/certificates");
    return res.data;
  },

  getLeaderboard: async () => {
    if (USE_MOCK) {
      const { LEADERBOARD } = await import("../data/mockData");
      return LEADERBOARD;
    }
    const res = await client.get("/leaderboard");
    return res.data;
  },
};
