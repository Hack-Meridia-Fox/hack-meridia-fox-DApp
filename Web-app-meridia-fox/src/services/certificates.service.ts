import client from './client';

export const certificatesService = {
  getAll: async () => {
    const res = await client.get('/certificates');
    return res.data;
  },

  issue: async (data: { chapterId: string; chapterTitle: string; examScore: number }) => {
    const res = await client.post('/certificates/issue', data);
    return res.data;
  },

  store: async (data: {
    chapterId: string;
    chapterTitle: string;
    actaVcId: string;
    txHash: string;
    examScore: number;
    type: 'official' | 'achievement';
  }) => {
    const res = await client.post('/certificates/store', data);
    return res.data;
  },

  verify: async (vcId: string) => {
    const res = await client.get(`/certificates/verify?vcId=${encodeURIComponent(vcId)}`);
    return res.data;
  },
};
