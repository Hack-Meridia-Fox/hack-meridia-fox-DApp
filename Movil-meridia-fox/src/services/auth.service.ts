import client from "./client";

const USE_MOCK = true;

export const authService = {
  login: async (email: string, password: string) => {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 1000));
      return {
        token: "mock-token-" + Date.now(),
        user: {
          id: "u1",
          email,
          name: email.split("@")[0],
          level: 1,
          xp: 0,
          streak: 0,
          xlmBalance: 0,
          lessonsCompleted: 0,
          walletAddress: "",
        },
      };
    }
    const res = await client.post("/auth/login", { email, password });
    return res.data;
  },

  register: async (name: string, email: string, password: string) => {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 1200));
      return {
        token: "mock-token-" + Date.now(),
        user: {
          id: "u-" + Date.now(),
          email,
          name,
          level: 1,
          xp: 0,
          streak: 0,
          xlmBalance: 0,
          lessonsCompleted: 0,
          walletAddress: "",
        },
      };
    }
    const res = await client.post("/auth/register", { name, email, password });
    return res.data;
  },
};
