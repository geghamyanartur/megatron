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
                  >Direct Partners</label
                >
              </div>
              <ul class="list-group list-group-flush">
                <li class="list-group-item justify-content-between d-flex">
                  <span>#</span>
                  <span>Invested</span>
                  <span>Address</span>
                  <span class="d-none d-md-inline">Joined At</span>
                </li>
                <li
                  v-for="(ref, ind) in referrals"
                  :key="ref.address"
                  class="list-group-item justify-content-between d-flex"
                >
                  <span> #{{ ind + 1 }} </span>
                  <span> {{ ref.totalInvestment }} TRX </span>
                  <span>
                    <a
                      class="float-right"
                      :href="`https://tronscan.org/#/contract/${
                        $contracts.cyberTron().address
                      }`"
                      :title="$contracts.cyberTron().address"
                      target="_blank"
                      >{{ ref.address.slice(0, 5) }}...{{
                        ref.address.slice(-5)
                      }}</a
                    >
                  </span>
                  <span class="d-none d-md-inline">{{
                    ref.timestamp.toLocaleString()
                  }}</span>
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
      referrals: [],
    };
  },
  computed: {
    ...mapGetters({
      address: 'auth/address',
      player: 'auth/player',
      stats: 'stats/data',
    }),
    referralsAddresses() {
      return this.stats.registrations.filter((d) => {
        return d.referrer === this.address;
      });
    },
  },
  watch: {
    async address(to) {
      if (to) {
        await this.loadPlayer(to);
        this.loadPartners();
      }
    },
  },
  async mounted() {
    await this.login();
    await this.loadStats();
    if (this.address) {
      this.loadPlayer(this.address);
    }
    this.loadPartners();
  },
  methods: {
    ...mapActions({
      login: 'auth/login',
      loadPlayer: 'auth/loadPlayer',
      loadStats: 'stats/load',
    }),
    async loadPartners() {
      this.referrals = await Promise.all(
        this.referralsAddresses.map(({ user, timestamp }) => {
          return this.$contracts
            .cyberTron()
            .player(user)
            .call({
              from: 'TJQFcT7Wn4nwCp3fFqWij2brBARwGTGSuG',
            })
            .then(
              ({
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
              }) => ({
                address: user,
                timestamp: new Date(timestamp),
                totalInvestment: Number(
                  this.$tronWeb().fromSun(totalInvestment, 'trx')
                ),
                totalVolumeTRX: Number(
                  this.$tronWeb().fromSun(totalVolumeTRX, 'trx')
                ),
                eventVariable: Number(
                  this.$tronWeb().fromSun(eventVariable, 'trx')
                ),
                directReferralIncome: Number(
                  this.$tronWeb().fromSun(directReferralIncome, 'trx')
                ),
                roiReferralIncome: Number(
                  this.$tronWeb().fromSun(roiReferralIncome, 'trx')
                ),
                currentInvestedAmount: Number(
                  this.$tronWeb().fromSun(currentInvestedAmount, 'trx')
                ),
                dailyIncome: Number(
                  this.$tronWeb().fromSun(dailyIncome, 'trx')
                ),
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
                superIncome: Number(
                  this.$tronWeb().fromSun(superIncome, 'trx')
                ),
                referralCount: referralCount.toNumber(),
                referrer,
              })
            );
        })
      );
    },
  },
};
</script>

<style lang="scss" scoped>
</style>
