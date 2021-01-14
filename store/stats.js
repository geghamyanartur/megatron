export const state = () => {
  return {
    totalInvested: 0,
    totalWithdraw: 0,
    totalUsers: 0,
    rewardPool: 0,
    totalBalance: 0,
    registrations: [],
  };
};

export const actions = {
  async load({ commit }) {
    try {
      commit('SET_DATA', {
      });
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
