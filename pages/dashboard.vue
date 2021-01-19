<template>
  <section class="main mt-md-n4 animate__animated animate__fadeInUp">
    <div class="container">
      <div class="col-lg-11 p-0 m-auto">
        <div class="alert d-flex flex-row p-0 mb-5">
          <div class="dashboard-alert-text d-flex align-items-center">
            <img
              src="../assets/images/icon/info-circle.svg"
              class="image-content-img"
            />
          </div>
          <div
            class="d-flex flex-md-row flex-column align-items-center border-left w-100"
          >
            <div class="d-flex dashboard-alert">
              <span class="dashboard-alert-text">
                You have XXX MTR matching bonus
              </span>
            </div>
            <button
              class="btn btn-danger-second btn-sm text-uppercase No shadow ml-md-auto mr-4 mb-4 mb-md-0"
              @click="claim(index)"
            >
              Claim
            </button>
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
                          :delay="3000"
                          :end-val="Number(player.totalInvestment)"
                          :options="{ separator: ',' }"
                        />
                        MTR
                      </td>
                      <!-- {{ player.totalInvestment }}  -->
                    </tr>
                    <tr>
                      <td class="text-uppercase">{{ $t("dashboard.income") }}</td>
                      <td>
                        <span class="text-gradient-warning">
                          <i-count-up
                            :delay="3000"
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
                          :delay="3000"
                          :end-val="Number(player.withdrawn)"
                          :options="{ separator: ',' }"
                        />
                        <!-- {{ player.withdrawn }}  -->
                        MTR /
                        <i-count-up
                          :delay="3000"
                          :end-val="Number(player.incomeLimit.toFixed(2))"
                          :options="{ separator: ',' }"
                        />
                        <!-- {{ player.incomeLimit.toFixed(2) }}  -->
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
                      <td class="text-uppercase">{{ $t("dashboard.reffer") }}</td>
                      <td>
                        <span class="text-gradient-warning-border">
                          {{ player.referrer.slice(0, 6) }}....{{
                            player.referrer.slice(-4, address.length)
                          }}
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td class="text-uppercase">{{ $t("dashboard.direct") }}</td>
                      <td>
                        <i-count-up
                          :delay="3000"
                          :end-val="Number(player.directPartners)"
                          :options="{ separator: ',' }"
                        />
                      </td>
                    </tr>
                    <tr>
                      <td class="text-uppercase">{{ $t("dashboard.total") }}</td>
                      <td>
                        <i-count-up
                          :delay="3000"
                          :end-val="Number(player.totalTeamPartners)"
                          :options="{ separator: ',' }"
                        />
                      </td>
                      <!-- {{ player.totalTeamPartners }} -->
                    </tr>
                    <tr>
                      <td class="text-uppercase">{{ $t("dashboard.volume") }}</td>
                      <td>
                        <i-count-up
                          :delay="3000"
                          :end-val="Number(player.volumeOfDirects)"
                          :options="{ separator: ',' }"
                        />
                        MTR
                      </td>
                      <!-- {{ player.volumeOfDirects }} -->
                    </tr>
                  </tbody>
                </table>
              </div>
            </statistics>
          </div>
          <div class="col-12">
            <statistics icon="download" :title="$t('dashboard.title_investment')">
              <div class="table-responsive">
                <table class="table table-statistics text-align-center mb-0">
                  <thead>
                    <tr>
                      <th scope="col">{{ $t("dashboard.package") }}</th>
                      <th scope="col">%</th>
                      <th scope="col">{{ $t("dashboard.investment") }}</th>
                      <th scope="col">{{ $t("dashboard.last") }}</th>
                      <th scope="col">{{ $t("dashboard.withdrawal") }}</th>
                      <th scope="col" class="text-left" colspan="2">
                        {{ $t("dashboard.date") }}
                      </th>
                      <th style="width: 25px"></th>
                    </tr>
                  </thead>
                  <tbody v-if="depositsWithPlans != 0">
                    <tr
                      v-for="(deposit, index) of depositsWithPlans"
                      :key="index"
                      class="text-align-center"
                    >
                      <td style="width: 128px">
                        <div class="square-block mt-0">
                          <img
                            :src="deposit.img"
                            alt=""
                            class="square-img"
                            :class="deposit.planetClass"
                          />
                        </div>
                      </td>
                      <td>{{ deposit.title }}</td>
                      <td>
                        {{ deposit.roi }} % <br />( +{{ deposit.dailyIncome }} MTR
                        )
                      </td>
                      <td class="text-uppercase">{{ deposit.amount }} MTR</td>
                      <td>
                        {{ deposit.firstDate }}
                      </td>
                      <td>{{ deposit.pendingIncome.toFixed(2) }} MTR</td>
                      <td>
                        <button
                          class="btn btn-primary btn-sm"
                          @click="claim(index)"
                        >
                        
                          Claim
                        </button>
                      </td>
                    </tr>
                  </tbody>
                  <tbody v-else>
                    <tr>
                      <td colspan="8" class="text-center py-md-5 py-3">
                        <p class="text-uppercase mb-sm-5">
                          <small> YOU have no investments yet </small>
                        </p>
                        <nuxt-link to="/">

                        <button
                          class="btn btn-danger-second px-5 py-2 rounded text-uppercase font-helvetica-book"
                      
                        >
                          Invest Now!
                        </button>
                        </nuxt-link>
                      </td>
                    </tr>
                  </tbody>
                </table>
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
    sum(x, y) {
      return x + y;
    },
    async claim(id) {
      this.$contracts.megatron().withdrawByPlan(id).send({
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
.btn {
  &-sm {
    padding: 5px 22px;
    border-radius: 4px;
  }
}
</style>
