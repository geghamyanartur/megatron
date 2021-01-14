export const state = () => {
  return {
    address: '',
    balance: 0,
    tokenBalance: 0,
    isLoggedIn: false,
    isConnected: false,
    player: {
      mtrAllowance: 0,
      totalInvestment: 0,
      totalWithdrawn: 0,
      totalWithdrawable: 0,
      totalVolumeTRX: 0,
      directReferralIncome: 0,
      roiReferralIncome: 0,
      lastSettledTime: 0,
      incomeLimitLeft: 0,
      investorPoolIncome: 0,
      sponsorPoolIncome: 0,
      superIncome: 0,
      referralCount: 0,
      referrer: '',
      deposits: [],
    },
  };
};

export const actions = {
  login({ commit }) {
    window.addEventListener('message', (e) => {
      // if (e.data?.message?.action === "tabReply") {
      //   console.log("tabReply event", e.data.message);
      //   if (e.data?.message?.data?.data?.address) {
      //     commit('LOGIN', { address: e.data.message.data.data.address });
      //   }
      // }
      if (e.data?.message?.action === 'setAccount') {
        if (e.data.message.data.address) {
          commit('LOGIN', { address: e.data.message.data.address });
        }
      }
      if (e.data?.message?.action === 'setNode') {
        console.log('setNode event', e.data.message);
      }
    });
    if (this.$tronWeb()) {
      this.$tronWeb()
        .isConnected()
        .then(() => {
          commit('SET_CONNECTED');
          const address = this.$tronWeb().defaultAddress.base58;
          if (address) {
            commit('LOGIN', { address });
          }
        });
      const watcher = setInterval(() => {
        if (this.$tronWeb().ready) {
          const address = this.$tronWeb().defaultAddress.base58;
          if (address) {
            commit('LOGIN', { address });
          }
          clearInterval(watcher);
        }
      }, 500);
      const address = this.$tronWeb().defaultAddress.base58;
      commit('LOGIN', { address });
    }
  },
  async loadPlayer({ commit }, address) {
    try {
      const mtrAllowance = await this.$contracts.mtr().allowance(address, this.$contracts.megatron().address).call({
        from: address,
      }).then((r) => Number(this.$tronWeb().fromSun(r)));
      const totalDepositsCount = await this.$contracts.megatron().depositsCount(address).call({
        from: address,
      }).then((r) => r.toNumber());
      const deposits = [];
      for (let i = 0; i < totalDepositsCount; i++) {
        const deposit = await this.$contracts.megatron().getDeposit(address, i).call().then((r) => ({
          amount: Number(this.$tronWeb().fromSun(r.amount)),
          checkpoint: r.checkpoint.toNumber(),
          roi: r.roi / 100,
        }));
        // const plan = await this.$contracts.megatron().deposits(address, i).call().then((r) => ({
        //   amount: Number(this.$tronWeb().fromSun(r.amount)),
        //   checkpoint: r.checkpoint.toNumber(),
        //   maxInvest: this.$tronWeb().fromSun(r.maxInvest),
        //   minInvest: this.$tronWeb().fromSun(r.maxInvest),
        //   roi: r.roi / 100,
        // }));
        deposits.push({ ...deposit });
      }
      const data = await this.$contracts.megatron().investors(address).call()
        .then((r) => ({
          dailyDirectReferralsCount: r.dailyDirectReferralsCount.toNumber(),
          directPartners: r.directPartners.toNumber(),
          directReferralReward: Number(this.$tronWeb().fromSun(r.directReferralReward)),
          matchingReferralReward: Number(this.$tronWeb().fromSun(r.matchingReferralReward)),
          referrer: this.$tronWeb().address.fromHex(r.referrer),
          superBonus: r.superBonus,
          totalInvested: Number(this.$tronWeb().fromSun(r.totalInvested)),
          totalWithdraw: Number(this.$tronWeb().fromSun(r.totalWithdraw)),
          volumeOfDirects: Number(this.$tronWeb().fromSun(r.volumeOfDirects)),
        }));
      const info = await this.$contracts.megatron().investorInfo(address).call()
        .then((r) => ({
          directPartners: r.directPartners.toNumber(),
          invested: Number(this.$tronWeb().fromSun(r.invested)),
          withdrawn: Number(this.$tronWeb().fromSun(r.withdrawn)),
          totalTeamPartners: r.totalTeamPartners.toNumber(),
        }));
      console.log(data);
      commit('SET_PLAYER', { mtrAllowance, ...data, ...info, deposits });
    } catch (err) {
      console.error(err);
    }
  },
};

export const mutations = {
  LOGIN(state, { address }) {
    if (address === state.address) {
      return;
    }
    state.address = address || '';
    state.isLoggedIn = true;
  },
  SET_PLAYER(state, player) {
    const totalWithdrawable =
      player.dailyIncome +
      player.directReferralIncome +
      player.roiReferralIncome +
      player.investorPoolIncome +
      player.sponsorPoolIncome +
      player.superIncome;
    const daysPassed = Math.floor(
      (Date.now() / 1000 - player.lastSettledTime) / (24 * 60 * 60)
    );
    const dailyROI = player.totalInvestment / 50;
    let totalWithdrawn = player.totalInvestment * 3 - player.incomeLimitLeft;
    totalWithdrawn -= totalWithdrawable;
    player.dailyIncome += Number((dailyROI * daysPassed).toFixed(0));
    state.player = { ...player, totalWithdrawn, totalWithdrawable };
  },
  SET_CONNECTED(state, isConnected = true) {
    state.isConnected = isConnected;
  },
};

export const getters = {
  address: ({ address }) => address,
  player: ({ player }) => player,
  isLoggedIn: ({ isLoggedIn }) => isLoggedIn,
  isConnected: ({ isConnected }) => isConnected,
};
