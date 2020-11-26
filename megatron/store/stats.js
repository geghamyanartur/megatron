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
      const roundId = await this.$contracts.cyberTron().roundID().call({
        from: 'TJQFcT7Wn4nwCp3fFqWij2brBARwGTGSuG',
      });
      const round = await this.$contracts.cyberTron().round(roundId).call({
        from: 'TJQFcT7Wn4nwCp3fFqWij2brBARwGTGSuG',
      });
      const rewardPool = Number(this.$tronWeb().fromSun(round.pool, 'trx'));
      commit('SET_DATA', { rewardPool });
      const totalBalance = Number(
        this.$tronWeb().fromSun(
          await this.$tronWeb().trx.getBalance(
            this.$contracts.cyberTron().address
          ),
          'trx'
        )
      );
      commit('SET_DATA', { totalBalance });

      const registrations = [];
      // let sinceTimestamp = 0;
      // while (true) {
      //   let results = await this.$tronWeb().event.getEventsByContractAddress(
      //     this.$contracts.cyberTron().address,
      //     { eventName: 'RegisterUserEvent', size: 20, sinceTimestamp }
      //   );
      //   results = results.map(({ result, timestamp, transaction }) => ({
      //     user: this.$tronWeb().address.fromHex(result._playerAddress),
      //     referrer: this.$tronWeb().address.fromHex(result._referrer),
      //     timestamp,
      //     transaction,
      //   }));
      //   registrations = registrations.concat(results);
      //   if (results.length < 20) {
      //     break;
      //   }
      //   sinceTimestamp = results[results.length - 1].timestamp - 1;
      // }

      let sinceTimestampW = 0;
      let totalWithdraw = 0;
      while (true) {
        const results = await this.$tronWeb().getEventResult(
          this.$contracts.cyberTron().address,
          {
            eventName: 'WithdrawEvent',
            size: 200,
            fromTimestamp: sinceTimestampW,
            since: sinceTimestampW,
          }
        );
        totalWithdraw += results
          .map(({ result }) =>
            Number(this.$tronWeb().fromSun(result.amount, 'trx'))
          )
          .reduce((n, t) => n + t, 0);
        commit('SET_DATA', {
          totalWithdraw: Math.max(totalWithdraw, 0),
        });
        if (results.length < 20) {
          break;
        }
        sinceTimestampW = results[results.length - 1].timestamp - 1;
      }

      // const withdraws = await this.$tronWeb().getEventResult(this.$contracts.cyberTron().address, { eventName: 'WithdrawEvent', size: 200 });
      const totalUsers = registrations.length;
      commit('SET_DATA', {
        totalUsers,
        registrations,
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
