<template>
  <section class="main mt-md-n4 animate__animated animate__fadeInUp">
    <div class="container">
      <div class="col-lg-11 p-0 m-auto">
        <div class="dashboard-alert-size">
          <div
            class="alert d-flex flex-row p-0 mb-4 animate__animated animate__fadeIn"
            v-if="player.matchingReferralReward"
          >
            <div class="dashboard-alert-text d-flex align-items-center">
              <img
                src="../assets/images/icon/info-circle.svg"
                class="image-content-img"
              />
            </div>
            <div
              class="d-flex flex-md-row align-items-center border-left w-100"
            >
              <div class="d-flex dashboard-alert">
                <span class="dashboard-alert-text">
                  You have
                  <b>{{ player.matchingReferralReward }} MTR</b> unclaimed ROI
                  matching bonus
                </span>
              </div>
              <button
                class="btn btn-danger-second btn-sm text-uppercase No shadow ml-auto mr-4"
                @click="claimMatchingReferralReward"
              >
                Claim
              </button>
            </div>
          </div>
          <div
            class="alert d-flex flex-row p-0 mb-4 animate__animated animate__fadeIn"
            v-if="player.directReferralReward"
          >
            <div class="dashboard-alert-text d-flex align-items-center">
              <img
                src="../assets/images/icon/info-circle.svg"
                class="image-content-img"
              />
            </div>
            <div
              class="d-flex flex-md-row align-items-center border-left w-100"
            >
              <div class="d-flex dashboard-alert">
                <span class="dashboard-alert-text">
                  You have
                  <b>{{ player.directReferralReward }} MTR</b> unclaimed direct
                  referral bonus
                </span>
              </div>
              <button
                class="btn btn-danger-second btn-sm text-uppercase No shadow ml-auto mr-4"
                @click="claimDirectReferralReward"
              >
                Claim
              </button>
            </div>
          </div>
          <div
            class="alert d-flex flex-row p-0 mb-4 animate__animated animate__fadeIn"
            v-if="player.superBonusReward"
          >
            <div class="dashboard-alert-text d-flex align-items-center">
              <img
                src="../assets/images/icon/info-circle.svg"
                class="image-content-img"
              />
            </div>
            <div
              class="d-flex flex-md-row align-items-center border-left w-100"
            >
              <div class="d-flex dashboard-alert">
                <span class="dashboard-alert-text">
                  You have
                  <b>{{ player.superBonusReward }} MTR</b> unclaimed Super Bonus
                </span>
              </div>
              <button
                class="btn btn-danger-second btn-sm text-uppercase No shadow ml-auto mr-4"
                @click="claimSuperBonusReward"
              >
                Claim
              </button>
            </div>
          </div>
          <div
            class="alert d-flex flex-row p-0 mb-4 animate__animated animate__fadeIn"
            v-if="player.topInvestorReward"
          >
            <div class="dashboard-alert-text d-flex align-items-center">
              <img
                src="../assets/images/icon/info-circle.svg"
                class="image-content-img"
              />
            </div>
            <div
              class="d-flex flex-md-row align-items-center border-left w-100"
            >
              <div class="d-flex dashboard-alert">
                <span class="dashboard-alert-text">
                  You have
                  <b>{{ player.topInvestorReward }} MTR</b> unclaimed Top
                  Investor Reward
                </span>
              </div>
              <button
                class="btn btn-danger-second btn-sm text-uppercase No shadow ml-auto mr-4"
                @click="claimTopInvestorReward"
              >
                Claim
              </button>
            </div>
          </div>
          <div
            class="alert d-flex flex-row p-0 mb-4 animate__animated animate__fadeIn"
            v-if="player.topSponsorReward"
          >
            <div class="dashboard-alert-text d-flex align-items-center">
              <img
                src="../assets/images/icon/info-circle.svg"
                class="image-content-img"
              />
            </div>
            <div
              class="d-flex flex-md-row align-items-center border-left w-100"
            >
              <div class="d-flex dashboard-alert">
                <span class="dashboard-alert-text">
                  You have
                  <b>{{ player.topSponsorReward }} MTR</b> unclaimed Top
                  Investor Reward
                </span>
              </div>
              <button
                class="btn btn-danger-second btn-sm text-uppercase No shadow ml-auto mr-4"
                @click="claimTopSponsorReward"
              >
                Claim
              </button>
            </div>
          </div>
        </div>

        <div class="row">
          <div class="col-lg-6">
            <statistics
              icon="messenger"
              :title="$t('dashboard.title_statistics')"
            >
              <div class="table-responsive">
                <table class="table table-statistics mb-0">
                  <tbody>
                    <tr>
                      <td class="text-uppercase">
                        {{ $t("dashboard.address") }}
                      </td>
                      <td>
                        <span class="text-gradient-warning-border">
                          {{ address.slice(0, 6) }}....{{
                            address.slice(-4, address.length)
                          }}
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td class="text-uppercase">
                        {{ $t("dashboard.invested") }}
                      </td>
                      <td>
                        <i-count-up
                          :delay="1000"
                          :end-val="Number(player.totalInvestment)"
                          :options="{ separator: ',' }"
                        />
                        MTR
                      </td>
                    </tr>
                    <tr>
                      <td class="text-uppercase">
                        {{ $t("dashboard.income") }}
                      </td>
                      <td>
                        <span class="text-gradient-warning">
                          <i-count-up
                            :delay="1000"
                            :end-val="Number(player.income)"
                            :options="{ separator: ',' }"
                          />
                          MTR {{ $t("dashboard.per_day") }}
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td class="text-uppercase">
                        {{ $t("dashboard.withdrawn") }}
                      </td>
                      <td>
                        <i-count-up
                          :delay="1000"
                          :end-val="player.totalWithdrawn"
                          :options="{ separator: ',' }"
                        />
                        MTR /
                        <i-count-up
                          :delay="1000"
                          :end-val="player.totalWithdrawn + player.incomeLimit"
                          :options="{ separator: ',' }"
                        />
                        MTR
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </statistics>
          </div>
          <div class="col-lg-6">
            <statistics icon="messenger" :title="$t('dashboard.title_reffer')">
              <div class="table-responsive">
                <table class="table table-statistics mb-0">
                  <tbody>
                    <tr>
                      <td class="text-uppercase">
                        {{ $t("dashboard.reffer") }}
                      </td>
                      <td>
                        <span class="text-gradient-warning-border">
                          {{ player.referrer.slice(0, 6) }}....{{
                            player.referrer.slice(-4, address.length)
                          }}
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td class="text-uppercase">
                        {{ $t("dashboard.direct") }}
                      </td>
                      <td>
                        <i-count-up
                          :delay="1000"
                          :end-val="player.totalDirects"
                          :options="{ separator: ',' }"
                        />
                      </td>
                    </tr>
                    <tr>
                      <td class="text-uppercase">
                        {{ $t("dashboard.total") }}
                      </td>
                      <td>
                        <i-count-up
                          :delay="1000"
                          :end-val="player.totalDirects"
                          :options="{ separator: ',' }"
                        />
                      </td>
                    </tr>
                    <tr>
                      <td class="text-uppercase">
                        {{ $t("dashboard.volume") }}
                      </td>
                      <td>
                        <i-count-up
                          :delay="1000"
                          :end-val="player.volumeOfDirects"
                          :options="{ separator: ',' }"
                        />
                        MTR
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </statistics>
          </div>
          <div class="col-12">
            <statistics
              icon="download"
              :title="$t('dashboard.title_investment')"
            >
              <div class="table-responsive">
                <table class="table table-statistics text-align-center mb-0">
                  <thead>
                    <tr>
                      <th scope="col">{{ $t("dashboard.package") }}</th>
                      <th scope="col">Daily ROI</th>
                      <th scope="col">{{ $t("dashboard.investment") }}</th>
                      <th scope="col">Withdrawn</th>
                      <th scope="col" class="text-left" colspan="2">
                        Pending Income
                      </th>
                    </tr>
                  </thead>
                  <tbody v-if="depositsWithPlans.length != 0">
                    <tr
                      v-for="(deposit, index) of depositsWithPlans"
                      :key="index"
                      class="text-align-center"
                    >
                      <td style="width: 64px" class="pr-0">
                        <div class="square-block m-0 p-0" style="width: 64px">
                          <img
                            :src="deposit.img"
                            alt=""
                            class="square-img"
                            :class="deposit.planetClass"
                          />
                        </div>
                      </td>
                      <td>
                        {{ deposit.roi }} % <br />( +{{ deposit.dailyIncome }}
                        MTR )
                      </td>
                      <td class="text-uppercase">{{ deposit.amount }} MTR</td>
                      <td>
                        {{ deposit.withdrawn.toFixed(0) }} /
                        {{ deposit.maxIncome.toFixed(0) }} MTR
                      </td>
                      <td>{{ deposit.pendingIncome.toFixed(2) }} MTR</td>
                      <td>
                        <button
                          class="btn btn-danger-second btn-sm text-uppercase No shadow"
                          @click="claim(index)"
                        >
                          Claim
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div class="text-center my-5">
                <button
                  v-if="depositsWithPlans != 0"
                  class="btn btn-sm btn-danger-second px-5 py-2 rounded text-uppercase"
                  @click="claim(index)"
                >
                  Claim income
                </button>
                <div v-else>
                  <h5 class="text-uppercase mb-5">
                    <small>YOU have no investments yet</small>
                  </h5>
                  <nuxt-link
                    :to="{ path: '/', hash: 'investPacks' }"
                    class="btn btn-sm btn-danger-second px-5 py-2 rounded text-uppercase"
                  >
                    Invest
                  </nuxt-link>
                </div>
              </div>
            </statistics>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script>
import player from "~/mixins/player";
import Statistics from "~/components/Statistics";
import { PLANETS } from "~/constants/planets";
import ICountUp from "vue-countup-v2";
import { mapGetters, mapActions } from "vuex";

export default {
  components: {
    Statistics,
    ICountUp,
  },
  mixins: [player],
  computed: {
    ...mapGetters({
      isConnected: "auth/isConnected",
      stats: "stats/data",
    }),
    income() {
      return this.player.deposits
        .map(({ roi, amount }) => (roi * amount) / 100)
        .reduce((n, t) => n + t, 0);
    },
    depositsWithPlans() {
      return this.player.deposits.map((d) => {
        const plan = PLANETS.filter(({ roi }) => roi === d.roi)[0];
        return { ...d, ...plan };
      });
    },
  },

  methods: {
    ...mapActions({
      loadStats: "stats/load",
    }),
    async claim(id) {
      this.$contracts.megatron().withdrawByPlan(id).send({
        from: this.address,
        feeLimit: 4e8,
      });
    },
    async claimDirectReferralReward() {
      this.$contracts.megatron().withdrawDirectReferralReward().send({
        from: this.address,
        feeLimit: 4e8,
      });
    },
    async claimMatchingReferralReward() {
      this.$contracts.megatron().withdrawMatchingReferralReward().send({
        from: this.address,
        feeLimit: 4e8,
      });
    },
    async claimTopInvestorReward() {
      this.$contracts.megatron().withdrawTopInvestorReward().send({
        from: this.address,
        feeLimit: 4e8,
      });
    },
    async claimTopPromoterReward() {
      this.$contracts.megatron().withdrawTopPromoterReward().send({
        from: this.address,
        feeLimit: 4e8,
      });
    },
    async claimSuperBonusReward() {
      this.$contracts.megatron().withdrawSuperBonusReward().send({
        from: this.address,
        feeLimit: 4e8,
      });
    },
  },

  data() {
    return {
      planets: PLANETS,
    };
  },
};
</script>

<style lang="scss" scoped>
.btn-sm {
  padding: 5px 22px;
  border-radius: 4px;
}
.table td {
  border-bottom: 1px solid $table-border-color !important;
}
.dashboard-alert-size {
  margin: -20px 0 50px;
  @include media-breakpoint-up(lg) {
    margin: -75px 0 50px;
  }
}
</style>
