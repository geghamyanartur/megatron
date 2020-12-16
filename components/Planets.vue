<template>
  <div class="row">
    <div
      v-for="(planet, index) of planets"
      :key="index"
      class="col-sm-10 mx-auto"
      :class="index > 1 && !isAllVisible ? 'd-none d-lg-block' : ''"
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
                      {{ planet.profit }} %/{{ $t("planets.day") }}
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
                  {{ $t("planets.invest") }} {{ planet.invest }}
                  {{ planet.fromMtr }} {{ planet.balance }} {{ planet.toMtr }}
                </p>
                <div class="input-group mb-3">
                  <input
                    type="text"
                    class="form-control mr-3"
                    placeholder="0 MTR"
                    v-model="planet.investAmount"
                  />
                  <div class="input-group-button order-lg-2 order-3">
                    <button
                      class="btn btn-sm font-weight-bold shadow-none border-0"
                      :class="planet.btnClass"
                      type="button"
                    >
                      {{ $t("planets.invest_button") }}
                    </button>
                  </div>
                  <div class="mr-auto pl-3 order-lg-3 order-2">
                    <p
                      class="smaller text-white mt-3"
                      v-if="!planet.investAmount"
                    >
                      * {{ planet.trxPercent }}% {{ $t("planets.in") }} TRX
                      {{ $t("planets.and") }} {{ planet.mtrPercent }}%
                      {{ $t("planets.in") }} MTR
                    </p>
                    <p class="smaller text-white mt-3" v-else>
                      *
                      {{ dailyProfit(planet.percent, planet.investAmount) }} TRX
                      +
                      {{ dailyProfit(planet.percent, planet.investAmount) }} MTR
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import mars from "@/assets/images/mars.png";
import pluton from "@/assets/images/pluton.png";
import earth from "@/assets/images/earth.png";
import venera from "@/assets/images/venera.png";
import neptun from "@/assets/images/neptun.png";
export default {
  data() {
    return {
      planets: [
        {
          investAmount: null,
          shadow: "shadow-warning",
          img: mars,
          title: "SOLARIS",
          percent: "2",
          btnClass: "btn-warning",
          planetClass: "",
          profit: 2,
          days: 300,
          totalPercent: 600,
          trxPercent: 1,
          mtrPercent: 1,
          invest: 10,
          balance: 25000,
          fromMtr: "MTR –",
          toMtr: "MTR",
        },
        {
          investAmount: null,
          shadow: "shadow-primary",
          img: venera,
          title: "Caprica",
          percent: "2.5",
          btnClass: "btn-primary",
          planetClass: "ovaled",
          profit: 2.5,
          days: 300,
          totalPercent: 750,
          trxPercent: 1.25,
          mtrPercent: 1.25,
          invest: 50000,
          balance: 250000,
          fromMtr: "MTR –",
          toMtr: "MTR",
        },
        {
          investAmount: null,
          shadow: "shadow-slate",
          img: neptun,
          title: "GALLIFREY",
          percent: "3",
          btnClass: "btn-slate",
          planetClass: "ovaled",
          profit: 3,
          days: 300,
          totalPercent: 900,
          trxPercent: 1.5,
          mtrPercent: 1.5,
          invest: 500000,
          balance: 1000000,
          fromMtr: "MTR –",
          toMtr: "MTR",
        },
        {
          investAmount: null,
          shadow: "shadow-danger",
          img: pluton,
          title: "KRYPTON",
          percent: "3.5",
          btnClass: "btn-danger",
          planetClass: "",
          profit: 3.5,
          days: 300,
          totalPercent: 1050,
          trxPercent: 1.75,
          mtrPercent: 1.75,
          invest: 1500000,
          balance: 3000000,
          fromMtr: "MTR –",
          toMtr: "MTR",
        },
        {
          investAmount: null,
          shadow: "shadow-info",
          img: earth,
          title: "TERRA PRIME",
          percent: "4",
          btnClass: "btn-info",
          planetClass: "ovaled",
          profit: 4,
          days: 300,
          totalPercent: 1200,
          trxPercent: 2,
          mtrPercent: 2,
          invest: 5000000,
          balance: "",
          fromMtr: "MTR",
          toMtr: this.$t("planets.plus_above"),
        },
      ],
    };
  },
  props: ["isAllVisible"],
  methods: {
    dailyProfit(percent, investAmount) {
      return (percent * investAmount) / 100;
    },
  },
};
</script>
