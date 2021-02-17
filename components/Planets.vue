<template>
  <div class="row">
    <form
      v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
      v-for="(planet, index) of planets"
      :key="index"
      class="col-sm-10 mx-auto animate__animated animated"
      :class="index > 1 && !isAllVisible ? 'd-none d-lg-block' : ''"
      @submit.prevent="onInvest(index, planets[index].investAmount)"
    >
      <div class="card" :class="planet.shadow">
        <div class="card-body">
          <div class="row">
            <div class="col-lg-5 text-center mx-auto pl-lg-0 pr-lg-4">
              <div class="col-5 col-sm-5 col-lg-7 p-0 m-auto">
                <div class="square-block">
                  <img
                    :src="planet.img"
                    alt=""
                    class="square-img"
                    :class="planet.planetClass"
                  />
                </div>
              </div>
              <h5 class="planet-block-title">{{ planet.title }}</h5>
              <p class="planet-block-text">{{ $t("planets.daily") }}</p>
              <h3 class="planet-block-percent">{{ planet.roi }} %</h3>
            </div>
            <div class="col-lg-7 pr-lg-5">
              <div class="planet-block-border">
                <div class="planet-block-group">
                  <div class="text-center mr-sm-5">
                    <p>{{ $t("planets.profit") }}*</p>
                    <p class="planet-block-border-text font-weight-bold">
                      {{ planet.roi }} % / {{ $t("planets.day") }}
                    </p>
                  </div>
                  <div class="text-center mr-sm-5">
                    <p>{{ $t("planets.period") }}</p>
                    <p class="planet-block-border-text font-weight-bold">
                      <i-count-up
                        :delay="1000"
                        :end-val="150"
                        :options="{ separator: ',' }"
                      />
                      {{ $t("planets.days") }}
                    </p>
                  </div>
                  <div class="text-center">
                    <p>{{ $t("planets.total") }}</p>
                    <p class="planet-block-border-text font-weight-bold">
                      {{ planet.roi * 150 }} %
                    </p>
                  </div>
                </div>
                <p class="mt-5 pl-3 small text-white">
                  {{ $t("planets.invest") }}
                  <i-count-up
                    :delay="1000"
                    :end-val="Number(planet.minInvest)"
                    :options="{ separator: ',' }"
                  />
                  <!-- {{ planet.minInvest.toLocaleString() }}  -->
                  {{ planet.fromMtr }}
                  <span v-if="planet.maxInvest"
                    >-
                    <i-count-up
                      :delay="1000"
                      :end-val="Number(planet.maxInvest)"
                      :options="{ separator: ',' }"
                    />
                    <!-- {{ planet.maxInvest.toLocaleString() }}  -->
                    MTR</span
                  >
                  <span v-else>{{ $t("planets.plus_above") }}</span>
                </p>
                <div
                  class="input-group mb-3"
                  v-if="player.mtrBalance >= planet.minInvest"
                >
                  <input
                    type="number"
                    class="form-control mr-3"
                    :min="planet.minInvest"
                    :max="
                      planet.maxInvest
                        ? Math.min(player.mtrBalance, planet.maxInvest)
                        : player.mtrBalance
                    "
                    placeholder="0 MTR"
                    v-model="planet.investAmount"
                  />
                  <div class="input-group-button order-lg-2 order-3">
                    <button
                      v-if="player.mtrAllowance > 0"
                      class="btn btn-sm font-weight-bold shadow-none border-0"
                      :class="planet.btnClass"
                      type="submit"
                      disabled
                    >
                      {{ $t("planets.invest_button") }}
                    </button>
                    <button
                      v-else
                      class="btn btn-sm font-weight-bold shadow-none border-0"
                      :class="planet.btnClass"
                      type="button"
                      @click="approve"
                      disabled
                    >
                      {{ $t("planets.unlock_button") }} MTR
                    </button>
                  </div>
                  <div class="mr-auto pl-3 order-lg-3 order-2">
                    <p class="smaller text-white mt-3">
                      {{ $t("planets.estimated_income") }}:
                      {{
                        dailyProfit(
                          planet.roi,
                          planet.investAmount
                        ).toLocaleString()
                      }}
                      MTR {{ $t("planets.per_day") }}
                    </p>
                  </div>
                </div>
                <div class="input-group mb-3" v-else>
                  <input
                    type="text"
                    :value="$t('planets.balance')"
                    class="form-control mr-3"
                    :min="planet.minInvest"
                    :max="
                      planet.maxInvest
                        ? Math.min(player.mtrBalance, planet.maxInvest)
                        : player.mtrBalance
                    "
                    disabled
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  </div>
</template>

<script>
import { PLANETS } from "@/constants/planets.js";
import player from "@/mixins/player";

export default {
  data() {
    return {
      planets: PLANETS,
    };
  },
  mixins: [player],
  props: ["isAllVisible", "onInvest"],
  methods: {
    dailyProfit(percent, investAmount) {
      return (percent * investAmount) / 100;
    },
    async approve() {
      if (!this.address) {
        this.$nuxt.$emit("openPopup");
      }
      try {
        await this.$contracts
          .mtr()
          .approve(
            this.$contracts.tokenPool().address,
            "115792089237316195423570985008687907853269984665640564039457584007913129639935"
          )
          .send({
            from: this.address,
          });
      } catch (e) {
        console.error(e);
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.card {
  margin-top: 25%;
  margin-bottom: 0;
}
</style>
