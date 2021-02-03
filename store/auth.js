export const state = () => {
  return {
    address: '',
    balance: 0,
    tokenBalance: 0,
    isLoggedIn: false,
    isConnected: false,
    refs: [],
    player: {
      totalIncome: 0,
      mtrBalance: 0,
      mtrAllowance: 0,
      totalInvestment: 0,
      totalWithdrawn: 0,
      totalWithdrawable: 0,
      totalDirects: 0,
      totalVolumeTRX: 0,
      directReferralReward: 0,
      matchingReferralReward: 0,
      superIncomeReward: 0,
      incomeLimit: 0,
      referrer: '',
      needsMigration: false,
      deposits: [],
      teamPartners: new Array(30).fill(0, 0, 30),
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
      const mtrAllowance = await this.$contracts.mtr().allowance(address, this.$contracts.tokenPool().address).call({
        from: address,
      }).then((r) => Number(this.$tronWeb().fromSun(r)));
      const mtrBalance = await this.$contracts.mtr().balanceOf(address).call({
        from: address,
      }).then((r) => Number(this.$tronWeb().fromSun(r)));
      const totalDepositsCount = await this.$contracts.megatron().depositsCount(address).call({
        from: address,
      }).then((r) => r.toNumber());
      const deposits = [];
      for (let i = 0; i < totalDepositsCount; i++) {
        const deposit = await this.$contracts.megatron().getDeposit(address, i).call().then((r) => {
          const roi = r.roi / 100;
          const amount = Number(this.$tronWeb().fromSun(r.amount));
          const dailyIncome = amount * roi / 100;
          const startTime = r.startTime.toNumber();
          const checkpoint = r.checkpoint.toNumber();
          return {
            amount,
            withdrawn: (checkpoint - startTime) * dailyIncome / 86400,
            maxIncome: amount * roi / 100,
            startTime,
            checkpoint,
            pendingIncome: (Math.floor(Date.now() / 1000) - r.checkpoint) * dailyIncome / 86400,
            roi,
            dailyIncome,
          };
        });
        deposits.push({ ...deposit });
      }
      const data = await this.$contracts.megatron().investors(address).call()
        .then((r) => ({
          directReferralReward: Number(this.$tronWeb().fromSun(r.directReferralReward)),
          matchingReferralReward: Number(this.$tronWeb().fromSun(r.matchingReferralReward)),
          superBonusReward: Number(this.$tronWeb().fromSun(r.superBonusReward)),
          topInvestorReward: Number(this.$tronWeb().fromSun(r.topInvestorReward)),
          topPromoterReward: Number(this.$tronWeb().fromSun(r.topPromoterReward)),
          referrer: this.$tronWeb().address.fromHex(r.referrer),
          totalInvestment: Number(this.$tronWeb().fromSun(r.totalInvested)),
          totalWithdrawn: Number(this.$tronWeb().fromSun(r.totalWithdrawn)),
          totalDirects: r.totalDirects.toNumber(),
          volumeOfDirects: Number(this.$tronWeb().fromSun(r.volumeOfDirects)),
          incomeLimit: Number(this.$tronWeb().fromSun(r.incomeLimit)),
        }));
      const totalIncome = deposits.map(({ pendingIncome }) => pendingIncome).reduce((n, t) => n + t, 0);
      let needsMigration = (await this.$contracts.megatronOld().investors(address).call({
        from: address,
      })).totalInvested.toNumber() > 0;
      if (needsMigration) {
        needsMigration = !(await this.$contracts.megatron().isMigrated(address).call({
          from: address,
        }));
      }
      const teamPartners = (await this.$axios.get(`https://api.megatron.live/investors/${address}`)).data?.referralsPerLevel || new Array(30).fill(0, 0, 30);
      commit('SET_PLAYER', { mtrAllowance, totalIncome, mtrBalance, ...data, deposits, needsMigration, teamPartners });
    } catch (err) {
      console.error(err);
    }
  },
  async loadReferrals({ commit }, address) {
    const refs = (await this.$axios.get(`https://api.megatron.live/investments?referrer=${address}`)).data?.items || [];

    commit('SET_REFS', refs);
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
    state.player = { ...player };
  },
  SET_CONNECTED(state, isConnected = true) {
    state.isConnected = isConnected;
  },
  SET_REFS(state, refs) {
    state.refs = refs;
  },
};

export const getters = {
  address: ({ address }) => address,
  player: ({ player }) => player,
  refs: ({ refs }) => refs,
  isLoggedIn: ({ isLoggedIn }) => isLoggedIn,
  isConnected: ({ isConnected }) => isConnected,
};
