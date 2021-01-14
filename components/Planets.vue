<template>
  <div class="row">
    <form
      v-for="(planet, index) of planets"
      :key="index"
      class="col-sm-10 mx-auto"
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
              <h3 class="planet-block-percent">{{ planet.percent }} %</h3>
            </div>
            <div class="col-lg-7 pr-lg-5">
              <div class="planet-block-border">
                <div class="planet-block-group">
                  <div class="text-center mr-sm-5">
                    <p>{{ $t("planets.profit") }}*</p>
                    <p class="planet-block-border-text font-weight-bold">
                      {{ planet.profit }} % / {{ $t("planets.day") }}
                    </p>
                  </div>
                  <div class="text-center mr-sm-5">
                    <p>{{ $t("planets.period") }}</p>
                    <p class="planet-block-border-text font-weight-bold">
                      {{ planet.days }} {{ $t("planets.days") }}
                    </p>
                  </div>
                  <div class="text-center">
                    <p>{{ $t("planets.total") }}</p>
                    <p class="planet-block-border-text font-weight-bold">
                      {{ planet.totalPercent }} %
                    </p>
                  </div>
                </div>
                <p class="mt-5 pl-3 small text-white">
                  {{ $t("planets.invest") }}
                  {{ planet.minInvest.toLocaleString() }} {{ planet.fromMtr }}
                  <span v-if="planet.maxInvest"
                    >{{ planet.maxInvest.toLocaleString() }} MTR</span
                  >
                  <span v-else>{{ $t("planets.plus_above") }}</span>
                </p>
                <div class="input-group mb-3">
                  <input
                    type="number"
                    class="form-control mr-3"
                    :min="planet.minInvest"
                    :max="planet.maxInvest"
                    placeholder="0 MTR"
                    v-model="planet.investAmount"
                  />
                  <div class="input-group-button order-lg-2 order-3">
                    <button
                      v-if="player.mtrAllowance > 0"
                      class="btn btn-sm font-weight-bold shadow-none border-0"
                      :class="planet.btnClass"
                      type="submit"
                    >
                      {{ $t("planets.invest_button") }}
                    </button>
                    <button
                      v-else
                      class="btn btn-sm font-weight-bold shadow-none border-0"
                      :class="planet.btnClass"
                      type="button"
                      @click="approve"
                    >
                      Unlock MTR
                    </button>
                  </div>
                  <div class="mr-auto pl-3 order-lg-3 order-2">
                    <p class="smaller text-white mt-3">
                      Estimated income:
                      {{
                        dailyProfit(
                          planet.percent,
                          planet.investAmount
                        ).toLocaleString()
                      }}
                      MTR per day
                    </p>
                  </div>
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
import mars from "@/assets/images/mars.png";
import pluton from "@/assets/images/pluton.png";
import earth from "@/assets/images/earth.png";
import venera from "@/assets/images/venera.png";
import neptun from "@/assets/images/neptun.png";

import { mapGetters } from "vuex";

export default {
  data() {
    return {
      planets: [
        {
          investAmount: 10,
          shadow: "shadow-warning",
          img: mars,
          title: "SOLARIS",
          percent: "2",
          btnClass: "btn-warning",
          planetClass: "",
          profit: 2,
          days: 300,
          totalPercent: 600,
          mtrPercent: 1,
          minInvest: 10,
          maxInvest: 25000,
          fromMtr: "MTR –",
          toMtr: "MTR",
        },
        {
          investAmount: 50000,
          shadow: "shadow-primary",
          img: venera,
          title: "Caprica",
          percent: "2.5",
          btnClass: "btn-primary",
          planetClass: "ovaled",
          profit: 2.5,
          days: 300,
          totalPercent: 750,
          mtrPercent: 1.25,
          minInvest: 50000,
          maxInvest: 250000,
          fromMtr: "MTR –",
          toMtr: "MTR",
        },
        {
          investAmount: 500000,
          shadow: "shadow-slate",
          img: neptun,
          title: "GALLIFREY",
          percent: "3",
          btnClass: "btn-slate",
          planetClass: "ovaled",
          profit: 3,
          days: 300,
          totalPercent: 900,
          mtrPercent: 1.5,
          minInvest: 500000,
          maxInvest: 1000000,
          fromMtr: "MTR –",
          toMtr: "MTR",
        },
        {
          investAmount: 1500000,
          shadow: "shadow-danger",
          img: pluton,
          title: "KRYPTON",
          percent: "3.5",
          btnClass: "btn-danger",
          planetClass: "",
          profit: 3.5,
          days: 300,
          totalPercent: 1050,
          mtrPercent: 1.75,
          minInvest: 1500000,
          maxInvest: 3000000,
          fromMtr: "MTR –",
          toMtr: "MTR",
        },
        {
          investAmount: 5000000,
          shadow: "shadow-info",
          img: earth,
          title: "TERRA PRIME",
          percent: "4",
          btnClass: "btn-info",
          planetClass: "ovaled",
          profit: 4,
          days: 300,
          totalPercent: 1200,
          mtrPercent: 2,
          minInvest: 5000000,
          maxInvest: null,
        },
      ],
    };
  },
  props: ["isAllVisible", "onInvest"],
  computed: {
    ...mapGetters({
      player: "auth/player",
      address: "auth/address",
    }),
  },
  methods: {
    dailyProfit(percent, investAmount) {
      return (percent * investAmount) / 100;
    },
    async approve() {
      await this.$contracts
        .mtr()
        .approve(this.$contracts.megatron().address, "100000000000000000")
        .send({
          from: this.address,
        });
    },
  },
};
</script>
