export const state = () => {
  return {
    address: '',
    balance: 0,
    tokenBalance: 0,
    isLoggedIn: false,
    isConnected: false,
    player: {
      totalInvestment: 0,
      totalWithdrawn: 0,
      totalWithdrawable: 0,
      totalVolumeTRX: 0,
      eventVariable: 0,
      directReferralIncome: 0,
      roiReferralIncome: 0,
      currentInvestedAmount: 0,
      dailyIncome: 0,
      lastSettledTime: 0,
      incomeLimitLeft: 0,
      investorPoolIncome: 0,
      sponsorPoolIncome: 0,
      superIncome: 0,
      referralCount: 0,
      referrer: null,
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
        .then((r) => {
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
      const {
        totalInvestment,
        totalVolumeTRX,
        eventVariable,
        directReferralIncome,
        roiReferralIncome,
        currentInvestedAmount,
        dailyIncome,
        lastSettledTime,
        incomeLimitLeft,
        investorPoolIncome,
        sponsorPoolIncome,
        superIncome,
        referralCount,
        referrer,
      } = await this.$contracts.cyberTron().player(address).call({
        from: address,
      });
      const timeLeft = await this.$contracts
        .cyberTron()
        .getPlayerInfo(address)
        .call({
          from: address,
        });
      commit('SET_PLAYER', {
        totalInvestment: Number(
          this.$tronWeb().fromSun(totalInvestment, 'trx')
        ),
        totalVolumeTRX: Number(this.$tronWeb().fromSun(totalVolumeTRX, 'trx')),
        eventVariable: Number(this.$tronWeb().fromSun(eventVariable, 'trx')),
        directReferralIncome: Number(
          this.$tronWeb().fromSun(directReferralIncome, 'trx')
        ),
        roiReferralIncome: Number(
          this.$tronWeb().fromSun(roiReferralIncome, 'trx')
        ),
        currentInvestedAmount: Number(
          this.$tronWeb().fromSun(currentInvestedAmount, 'trx')
        ),
        dailyIncome: Number(this.$tronWeb().fromSun(dailyIncome, 'trx')),
        lastSettledTime: lastSettledTime.toNumber(),
        incomeLimitLeft: Number(
          this.$tronWeb().fromSun(incomeLimitLeft, 'trx')
        ),
        investorPoolIncome: Number(
          this.$tronWeb().fromSun(investorPoolIncome, 'trx')
        ),
        sponsorPoolIncome: Number(
          this.$tronWeb().fromSun(sponsorPoolIncome, 'trx')
        ),
        superIncome: Number(this.$tronWeb().fromSun(superIncome, 'trx')),
        referralCount: referralCount.toNumber(),
        referrer: this.$tronWeb().address.fromHex(referrer),
        timeLeft: parseInt(timeLeft._hex),
      });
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
