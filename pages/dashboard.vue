<template>
  <section class="main mt-lg-n4 animate__animated animate__fadeInUp">
    <div class="container">
      <div class="col-lg-11 p-0 m-auto">
        <div class="dashboard-alert-size">
          <alert-ui
            v-if="player.matchingReferralReward"
            :on-click="claimMatchingReferralReward"
          >
            <template v-slot:body>
              {{ $t("dashboard.you_have") }}
              <b>{{ player.matchingReferralReward }}</b>
              {{ $t("dashboard.roi") }}
              {{ $t("dashboard.bonus") }}
            </template>
          </alert-ui>

          <alert-ui
            v-if="player.directReferralReward"
            :on-click="claimDirectReferralReward"
          >
            <template v-slot:body>
              {{ $t("dashboard.you_have") }}
              <b>{{ player.directReferralReward }}</b>
              {{ $t("dashboard.referral") }}
              {{ $t("dashboard.bonus") }}
            </template>
          </alert-ui>

          <alert-ui
            v-if="player.superBonusReward"
            :on-click="claimSuperBonusReward"
          >
            <template v-slot:body>
              {{ $t("dashboard.you_have") }}
              <b>{{ player.superBonusReward }}</b>
              {{ $t("dashboard.super_bonus") }}
            </template>
          </alert-ui>

          <alert-ui
            v-if="player.topInvestorReward"
            :on-click="claimTopInvestorReward"
          >
            <template v-slot:body>
              {{ $t("dashboard.you_have") }}
              <b>{{ player.topInvestorReward }}</b>
              {{ $t("dashboard.investor") }}
            </template>
          </alert-ui>

          <alert-ui
            v-if="player.topSponsorReward"
            :on-click="claimTopSponsorReward"
          >
            <template v-slot:body>
              {{ $t("dashboard.you_have") }}
              <b>{{ player.topSponsorReward }}</b> {{ $t("dashboard.sponsor") }}
            </template>
          </alert-ui>
        </div>
        <div class="row">
          <div class="col-lg-6">
            <statistics
              v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
              class="animate__animated animated"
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
                        <span class="text-gradient-orange-border">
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
                        <span class="text-gradient-orange">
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
            <statistics
              v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
              class="animate__animated animated"
              icon="messenger"
              :title="$t('dashboard.title_reffer')"
            >
              <div class="table-responsive">
                <table class="table table-statistics mb-0">
                  <tbody>
                    <tr>
                      <td class="text-uppercase">
                        {{ $t("dashboard.reffer") }}
                      </td>
                      <td>
                        <span class="text-gradient-orange-border">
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
              v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
              class="animate__animated animated"
              icon="download"
              :title="$t('dashboard.title_investment')"
            >
              <div class="table-responsive">
                <table class="table table-statistics text-align-center mb-0">
                  <thead>
                    <tr>
                      <th scope="col">{{ $t("dashboard.package") }}</th>
                      <th scope="col">{{ $t("dashboard.roi") }}</th>
                      <th scope="col">{{ $t("dashboard.investment") }}</th>
                      <th scope="col">{{ $t("dashboard.withdrawn") }}</th>
                      <th scope="col" class="text-left" colspan="2">
                        {{ $t("dashboard.income") }}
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
                          {{ $t("dashboard.button_claim") }}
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
                  {{ $t("dashboard.claim") }}
                </button>
                <div v-else>
                  <h5 class="text-uppercase mb-5">
                    <small> {{ $t("dashboard.text") }}</small>
                  </h5>
                  <nuxt-link
                    :to="{ path: '/', hash: 'investPacks' }"
                    class="btn btn-sm btn-danger-second px-5 py-2 rounded text-uppercase"
                  >
                    {{ $t("dashboard.invest") }}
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
import stats from "~/mixins/stats";
import { PLANETS } from "~/constants/planets";
import { mapGetters } from "vuex";

export default {
  mixins: [player, stats],
  computed: {
    ...mapGetters({
      isConnected: "auth/isConnected",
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
  created() {
    this.$nuxt.$emit("displayAlert", true);
  },
  beforeDestroy() {
    this.$nuxt.$emit("displayAlert", false);
  },
  methods: {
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
