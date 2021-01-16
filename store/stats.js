export const state = () => {
  return {
    totalInvestment: 0,
    totalWithdrawn: 0,
    totalUsers: 0,
    secsUntilRewards: 0,
  };
};

export const actions = {
  async load({ commit }) {
    try {
      const data = await this.$contracts.megatron().stats().call({
        from: 'TVjdfD5dNTW4aGpabTWtfqHwVsN6rz4ciN',
      }).then((r) => ({
        totalInvestment: Number(this.$tronWeb().fromSun(r.totalInvested)),
        totalWithdrawn: Number(this.$tronWeb().fromSun(r.totalWithdraw)),
        totalUsers: r.totalUsers.toNumber(),
        secsUntilRewards: Math.floor(r.secUntilRoundEnd.toNumber() - (Date.now() / 1000)),
      }));
      commit('SET_DATA', data);
    } catch (err) {
      console.error(err);
    }
  },
};

export const mutations = {
  SET_DATA(state, data) {
    Object.keys(data).forEach((key) => {
      state[key] = data[key];
    });
  },
};

export const getters = {
  data: (state) => state,
};
