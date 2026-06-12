import client from './client';

export const walletService = {
  getBalance: async () => {
    const res = await client.get('/users/me/wallet/balance');
    return res.data;
  },

  getRewardHistory: async () => {
    const res = await client.get('/users/me/rewards/history');
    return res.data;
  },

  getTotalRewards: async () => {
    const res = await client.get('/users/me/rewards/total');
    return res.data;
  },

  connect: async (address: string) => {
    const res = await client.post('/users/me/wallet/connect', { address });
    return res.data;
  },

  disconnect: async () => {
    const res = await client.post('/users/me/wallet/disconnect');
    return res.data;
  },

  withdrawToExternal: async (amount: string) => {
    const res = await client.post('/users/me/wallet/withdraw', { amount });
    return res.data;
  },

  exportSecretKey: async (password: string) => {
    const res = await client.post('/users/me/wallet/export-secret', { password });
    return res.data;
  },

  submitSignedTransaction: async (xdr: string) => {
    const res = await client.post('/stellar/submit-signed', { xdr });
    return res.data;
  },

  buildUnsignedTransaction: async (publicKey: string, operations: unknown[]) => {
    const res = await client.post('/stellar/build-unsigned', { publicKey, operations });
    return res.data;
  },
};
