<template>
  <div class="container">
    <h1 class="text-center mb-5" style="font-size: 24px;">
      The First Ever 100% Decentralized <br />
      International Crowdfunding & Crowdsharing Platform
    </h1>
    <div class="row">
      <div class="col-12">
        <div class="row align-items-center">
          <div class="col-12 col-lg-6">
            <div class="card">
              <div class="card-header">
                <label class="m-0" for="investAmountInput"
                  >Investment History</label
                >
              </div>
              <ul class="list-group list-group-flush">
                <li
                  v-for="(investment, ind) in history"
                  :key="investment.time.getTime()"
                  class="list-group-item justify-content-between d-flex"
                >
                  <span> #{{ ind + 1 }} </span>
                  <span> {{ investment.amount }} TRX </span>
                  <span> {{ investment.time.toLocaleString() }} </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>


<script>
import { mapGetters, mapActions } from 'vuex';

export default {
  components: {},
  data() {
    return {
      amount: 2000,
      history: [],
    };
  },
  computed: {
    ...mapGetters({
      address: 'auth/address',
      player: 'auth/player',
      stats: 'stats/data',
    }),
  },
  watch: {
    async address(to) {
      if (to) {
        await this.loadPlayer(to);
        this.loadHistory(to);
      }
    },
  },
  async mounted() {
    await this.login();
    // await this.loadStats();
    // if (this.address) {
    //   this.loadPlayer(this.address);
    // }
    if (this.address) {
      this.loadHistory(this.address);
    }
  },
  methods: {
    ...mapActions({
      login: 'auth/login',
      loadPlayer: 'auth/loadPlayer',
      loadStats: 'stats/load',
    }),
    // async loadHistory(address) {
    //   this.history = [];
    //   let i = 0;
    //   while (true) {
    //     try {
    //       const [amount, time] = await this.$contracts
    //         .cyberTron()
    //         .investments(address, i)
    //         .call({
    //           from: 'TJQFcT7Wn4nwCp3fFqWij2brBARwGTGSuG',
    //         });
    //       this.history.push({
    //         amount: this.$tronWeb().fromSun(parseInt(amount._hex), 'trx'),
    //         time: new Date(parseInt(time) * 1000),
    //       });
    //       i++;
    //     } catch (err) {
    //       break;
    //     }
    //   }
    // },
  },
};
</script>

<style lang="scss" scoped>
</style>
