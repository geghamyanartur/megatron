export const state = () => {
  return {
    totalInvestment: 0,
    totalWithdrawn: 0,
    totalUsers: 0,
    secsUntilRewards: 0,
    dailyPool: 0,
    topSponsors: [],
    topInvestors: [],
  };
};

export const actions = {
  async load({ commit }) {
    try {
      const data = await this.$contracts.megatron().stats().call({
        from: 'TVjdfD5dNTW4aGpabTWtfqHwVsN6rz4ciN',
      }).then((r) => ({
        totalInvestment: Number(this.$tronWeb().fromSun(r.totalInvested)),
        totalWithdrawn: Number(this.$tronWeb().fromSun(r.totalWithdrawn)),
        totalUsers: r.totalUsers.toNumber() * 3,
      }));
      data.dailyPool = await this.$contracts.megatron().dailyPool().call({
        from: 'TVjdfD5dNTW4aGpabTWtfqHwVsN6rz4ciN',
      }).then((r) => Number(this.$tronWeb().fromSun(r)));
      data.secsUntilRewards = await this.$contracts.megatron().dayStart().call({
        from: 'TVjdfD5dNTW4aGpabTWtfqHwVsN6rz4ciN',
      }).then((r) => r.toNumber() - Math.floor(Date.now() / 1000)) + 86400,
      commit('SET_DATA', data);
    } catch (err) {
      console.error(err);
    }
  },
  async loadLeaderboard({ commit }) {
    try {
      const sponsors = [];

      for (let plan = 0; plan < 5; plan++) {
        sponsors[plan] = [];
        for (let i = 0; i < 3; i++) {
          sponsors[plan].push(await this.$contracts.megatron().topPromoters(plan, i).call({
            from: 'TDNRCdFmyubzoDxjNsmQht2vxo7omyfXs2',
          }).then((r) => ({
            id: i,
            amt: Number(this.$tronWeb().fromSun(r.amt)),
            addr: this.$tronWeb().address.fromHex(r.addr),
          })));
        }
      }

      commit('SET_TOP_SPONSORS', sponsors);
      const investors = [];

      for (let plan = 0; plan < 5; plan++) {
        investors[plan] = [];
        for (let i = 0; i < 3; i++) {
          investors[plan].push(await this.$contracts.megatron().topInvestors(plan, i).call({
            from: 'TDNRCdFmyubzoDxjNsmQht2vxo7omyfXs2',
          }).then((r) => ({
            id: i,
            amt: Number(this.$tronWeb().fromSun(r.amt)),
            addr: this.$tronWeb().address.fromHex(r.addr),
          })));
        }
      }

      commit('SET_TOP_INVESTORS', investors);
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
  SET_TOP_SPONSORS(state, data) {
    state.topSponsors = data;
  },
  SET_TOP_INVESTORS(state, data) {
    state.topInvestors = data;
  }
};

export const getters = {
  data: (state) => state,
  topSponsors: ({ topSponsors }) => topSponsors,
  topInvestors: ({ topInvestors }) => topInvestors,
};
