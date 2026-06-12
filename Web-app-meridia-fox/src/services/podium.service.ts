import client from './client';

export const podiumService = {
  getGlobal: async () => {
    const res = await client.get('/podium/global');
    return res.data;
  },

  getWeekly: async () => {
    const res = await client.get('/podium/weekly');
    return res.data;
  },

  getByCity: async (city: string) => {
    const res = await client.get(`/podium/city?city=${encodeURIComponent(city)}`);
    return res.data;
  },

  getNfts: async () => {
    const res = await client.get('/podium/nfts');
    return res.data;
  },

  /** Dev/demo only — triggers a podium distribution cycle. */
  demoDistribute: async () => {
    const res = await client.post('/podium/demo-distribute');
    return res.data;
  },
};
