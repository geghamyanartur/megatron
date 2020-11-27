<template>
  <div class="container">
    <h1 class="text-center mb-5" style="font-size: 24px;">
      The First Ever 100% Decentralized <br />
      International Crowdfunding & Crowdsharing Platform
    </h1>
    <div class="row align-items-center">
      <div
        v-if="nextRound && nextRound.endTime"
        class="col-12 col-lg-6 col-xl-4 d-flex justify-content-start"
      >
        <div class="mb-5 card card-body">
          <h2 class="mb-3">Reward Pool:</h2>
          <h1 class="text-right">{{ nextRound.pool.toFixed(0) }} TRX</h1>
          <p class="text-right">
            <b>{{ (nextRound.pool / 10).toFixed(0) }}</b> TRX to be distributed
            today
          </p>
        </div>
      </div>
      <div
        v-if="nextRound && nextRound.endTime"
        class="col-12 col-lg-6 col-xl-8 d-flex justify-content-center justify-content-lg-end"
      >
        <div class="mb-5">
          <h2 class="mb-3">Next Reward Distribution In:</h2>
          <countdown
            :initial-time="nextRound.endTime - Math.floor(Date.now() / 1000)"
          />
        </div>
      </div>
      <div class="col-12 col-lg-6">
        <div class="card mb-5">
          <div class="card-header">
            <label class="m-0" for="investAmountInput">Top Sponsors</label>
          </div>
          <ul class="list-group list-group-flush">
            <li class="list-group-item">
              <div class="row nowrap">
                <div class="col col-auto">
                  <div style="width: 30px;">#</div>
                </div>
                <div class="col col-auto">
                  <div class="text-right" style="width: 100px;">
                    Volume
                  </div>
                </div>
                <div class="col text-right">
                  Address
                </div>
              </div>
            </li>
            <li
              v-for="(user, ind) in topPromoters"
              :key="ind"
              class="list-group-item"
            >
              <div class="row nowrap">
                <div class="col col-auto">
                  <div style="width: 30px;">#{{ ind + 1 }}</div>
                </div>
                <div class="col col-auto">
                  <div class="text-right" style="width: 100px;">
                    <i-count-up
                      :delay="3000"
                      :end-val="Number(user.amt.toFixed(0))"
                    />
                    <span> TRX</span>
                    <!-- {{ user.amt }} TRX -->
                  </div>
                </div>
                <div class="col">
                  <a
                    v-if="user.address"
                    class="text-overflow text-right"
                    target="_blank"
                    :href="`https://tronscan.org/#/address/${user.address}`"
                    :title="user.address"
                  >
                    {{ user.address.slice(0, 5) }}...{{
                      user.address.slice(-5)
                    }}</a
                  >
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
      <div class="col-12 col-lg-6">
        <div class="card mb-5">
          <div class="card-header">
            <label class="m-0" for="investAmountInput">Top Investors</label>
          </div>
          <ul class="list-group list-group-flush">
            <li class="list-group-item">
              <div class="row nowrap">
                <div class="col col-auto">
                  <div style="width: 30px;">#</div>
                </div>
                <div class="col col-auto">
                  <div class="text-right" style="width: 100px;">
                    Amount
                  </div>
                </div>
                <div class="col text-right">
                  Address
                </div>
              </div>
            </li>
            <li
              v-for="(user, ind) in topInvestors"
              :key="ind"
              class="list-group-item"
            >
              <div class="row nowrap">
                <div class="col col-auto">
                  <div style="width: 30px;">#{{ ind + 1 }}</div>
                </div>
                <div class="col col-auto">
                  <div class="text-right" style="width: 100px;">
                    <i-count-up
                      :delay="3000"
                      :end-val="Number(user.amt.toFixed(0))"
                    />
                    <span> TRX</span>
                    <!-- {{ user.amt }} TRX -->
                  </div>
                </div>
                <div class="col">
                  <a
                    v-if="user.address"
                    class="text-overflow text-right"
                    target="_blank"
                    :href="`https://tronscan.org/#/address/${user.address}`"
                    :title="user.address"
                  >
                    {{ user.address.slice(0, 5) }}...{{
                      user.address.slice(-5)
                    }}</a
                  >
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
      <div class="col-12 col-lg-6">
        <div class="card mb-5">
          <div class="card-header">
            <label class="m-0" for="investAmountInput">Last Top Sponsors</label>
          </div>
          <ul class="list-group list-group-flush">
            <li class="list-group-item">
              <div class="row nowrap">
                <div class="col col-auto">
                  <div style="width: 30px;">#</div>
                </div>
                <div class="col col-auto">
                  <div class="text-right" style="width: 100px;">
                    Volume
                  </div>
                </div>
                <div class="col col-auto">
                  <div class="text-right" style="width: 100px;">
                    Reward
                  </div>
                </div>
                <div class="col-4 col-sm text-right">
                  Address
                </div>
              </div>
            </li>
            <li
              v-for="(user, ind) in lastTopPromoters"
              :key="ind"
              class="list-group-item"
            >
              <div class="row nowrap">
                <div class="col col-auto">
                  <div style="width: 30px;">#{{ ind + 1 }}</div>
                </div>
                <div class="col col-auto">
                  <div v-if="user.amt" class="text-right" style="width: 100px;">
                    <i-count-up
                      :delay="3000"
                      :end-val="Number(user.amt.toFixed(0))"
                    />
                    <span> TRX</span>
                  </div>
                </div>
                <div class="col col-auto">
                  <div
                    v-if="user.reward"
                    class="text-right"
                    style="width: 100px;"
                  >
                    <i-count-up
                      :delay="3000"
                      :end-val="Number(user.reward.toFixed(0))"
                    />
                    <span> TRX</span>
                  </div>
                </div>
                <div class="col-4 col-sm">
                  <a
                    v-if="user.address"
                    class="text-overflow text-right"
                    target="_blank"
                    :href="`https://tronscan.org/#/address/${user.address}`"
                    :title="user.address"
                  >
                    {{ user.address.slice(0, 5) }}...{{
                      user.address.slice(-5)
                    }}</a
                  >
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
      <div class="col-12 col-lg-6">
        <div class="card mb-5">
          <div class="card-header">
            <label class="m-0" for="investAmountInput"
              >Last Top Investors</label
            >
          </div>
          <ul class="list-group list-group-flush">
            <li class="list-group-item">
              <div class="row nowrap">
                <div class="col col-auto">
                  <div style="width: 30px;">#</div>
                </div>
                <div class="col col-auto">
                  <div class="text-right" style="width: 100px;">
                    Amount
                  </div>
                </div>
                <div class="col col-auto">
                  <div class="text-right" style="width: 100px;">
                    Reward
                  </div>
                </div>
                <div class="col-4 col-sm text-right">
                  Address
                </div>
              </div>
            </li>
            <li
              v-for="(user, ind) in lastTopInvestors"
              :key="ind"
              class="list-group-item"
            >
              <div class="row nowrap">
                <div class="col col-auto">
                  <div style="width: 30px;">#{{ ind + 1 }}</div>
                </div>
                <div class="col col-auto">
                  <div
                    v-if="user.reward"
                    class="text-right"
                    style="width: 100px;"
                  >
                    <i-count-up
                      :delay="3000"
                      :end-val="Number(user.amt.toFixed(0))"
                    />
                    <span> TRX</span>
                  </div>
                </div>
                <div class="col col-auto">
                  <div
                    v-if="user.reward"
                    class="text-right"
                    style="width: 100px;"
                  >
                    <i-count-up
                      :delay="3000"
                      :end-val="Number(user.reward.toFixed(0))"
                    />
                    <span> TRX</span>
                  </div>
                </div>
                <div class="col-4 col-sm">
                  <a
                    v-if="user.address"
                    class="text-overflow text-right"
                    target="_blank"
                    :href="`https://tronscan.org/#/address/${user.address}`"
                    :title="user.address"
                  >
                    {{ user.address.slice(0, 5) }}...{{
                      user.address.slice(-5)
                    }}</a
                  >
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>


<script>
import { mapGetters, mapActions } from 'vuex';
import ICountUp from 'vue-countup-v2';
import Countdown from '~/components/Countdown';

export default {
  components: {
    Countdown,
    ICountUp,
  },
  data() {
    return {
      nextRound: null,
      roundId: 0,
      topPromoters: Array(3).fill({ amt: 0, address: '' }),
      topInvestors: Array(3).fill({ amt: 0, address: '' }),
      lastTopInvestors: Array(3).fill({ amt: 0, address: '' }),
      lastTopPromoters: Array(3).fill({ amt: 0, address: '' }),
    };
  },
  computed: {
    ...mapGetters({
      address: 'auth/address',
      player: 'auth/player',
      stats: 'stats/data',
    }),
  },
  mounted() {
    this.loadHistory();
  },
  methods: {
    ...mapActions({
      login: 'auth/login',
      loadPlayer: 'auth/loadPlayer',
      loadStats: 'stats/load',
    }),
    async loadData(param) {
      let n = 0;
      this[param] = [];
      while (n < 3) {
        const r = await this.$contracts
          .cyberTron()
          [param](n)
          .call({
            from: 'TJQFcT7Wn4nwCp3fFqWij2brBARwGTGSuG',
          })
          .then(({ amt, addr }) => {
            return {
              amt: Number(this.$tronWeb().fromSun(amt, 'trx')),
              address: this.$tronWeb().address.fromHex(addr),
            };
          })
          .catch((err) => {
            console.error(err);
            return { amt: 0, address: '---', reward: 0 };
          });
        if (param.includes('last')) {
          const rewardIndex = `${param}WinningAmount`;
          r.reward = await this.$contracts
            .cyberTron()
            [rewardIndex](n)
            .call({
              from: 'TJQFcT7Wn4nwCp3fFqWij2brBARwGTGSuG',
            })
            .then((d) => {
              return Number(this.$tronWeb().fromSun(parseInt(d._hex), 'trx'));
            })
            .catch((err) => {
              console.error(err);
              return 0;
            });
        }
        this[param].push(r);
        n++;
      }
    },
    async loadNextRound() {
      this.roundId = this.nextRound = await this.$contracts
        .cyberTron()
        .roundID()
        .call({
          from: 'TJQFcT7Wn4nwCp3fFqWij2brBARwGTGSuG',
        });
      this.nextRound = await this.$contracts
        .cyberTron()
        .round(this.roundId)
        .call({
          from: 'TJQFcT7Wn4nwCp3fFqWij2brBARwGTGSuG',
        })
        .then((r) => {
          return {
            startTime: parseInt(r.startTime._hex),
            endTime: parseInt(r.endTime._hex),
            pool: Number(this.$tronWeb().fromSun(parseInt(r.pool._hex), 'trx')),
            ended: r.ended,
          };
        });
    },
    async loadHistory(address) {
      await this.loadData('topPromoters').catch(console.error);
      await this.loadData('topInvestors').catch(console.error);
      await this.loadData('lastTopInvestors').catch(console.error);
      await this.loadData('lastTopPromoters').catch(console.error);
      await this.loadNextRound().catch(console.error);
    },
  },
};
</script>

<style lang="scss" scoped>
li span {
  // display: flex;

  &:first-child {
    width: 30px;
  }

  &:nth-child(2) {
    text-align: right;
    width: 100px;
  }

  &:nth-child(3) {
    text-align: right;
    width: auto;
  }
}
.text-overflow {
  display: block;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
  max-width: 200px;
  margin-left: auto;
  width: 100%;
}
.list-group {
  white-space: nowrap;
  flex-wrap: nowrap;
  overflow-x: auto;
}
.nowrap {
  flex-wrap: nowrap;
}
.list-group-item {
  border-bottom: 1px solid rgba(#fff, 0.7);
}
</style>
