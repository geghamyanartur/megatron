<template>
  <!-- <div class="col-sm-10 m-auto"> -->
  <div class="card" :class="shadow">
    <div class="card-body">
      <div class="row">
        <div class="col-lg-5 text-center mx-auto pl-lg-0 pr-lg-4">
          <div class="col-5 col-sm-5 col-lg-7 p-0 m-auto">
            <div class="square-block">
              <img :src="img" alt="" class="square-img" :class="planetClass" />
            </div>
          </div>
          <h5 class="planet-block-title">{{ title }}</h5>
          <p class="planet-block-text">{{ $t("planets.daily") }}</p>
          <h3 class="planet-block-percent">{{ percent }} %</h3>
        </div>
        <div class="col-lg-7 pr-lg-5">
          <div class="planet-block-border">
            <div class="planet-block-group">
              <div class="text-center mr-sm-5">
                <p>{{ $t("planets.profit") }}*</p>
                <p class="planet-block-border-text font-weight-bold">
                  {{ profit }} %/{{ $t("planets.day") }}
                </p>
              </div>
              <div class="text-center mr-sm-5">
                <p>{{ $t("planets.period") }}</p>
                <p class="planet-block-border-text font-weight-bold">
                  {{ days }} {{ $t("planets.days") }}
                </p>
              </div>
              <div class="text-center">
                <p>{{ $t("planets.total") }}</p>
                <p class="planet-block-border-text font-weight-bold">
                  {{ totalPercent }} %
                </p>
              </div>
            </div>
            <p class="mt-5 pl-3 small text-white">
              {{ $t("planets.invest") }} {{ invest }} {{ fromMtr }}
              {{ balance }} {{ toMtr }}
            </p>
            <div class="input-group mb-3">
              <input
                type="text"
                class="form-control mr-3"
                placeholder="0 MTR"
                v-model="investAmount"
              />
              <div class="input-group-button order-lg-2 order-3">
                <button
                  class="btn btn-sm font-weight-bold shadow-none border-0"
                  :class="btnClass"
                  type="button"
                >
                  {{ $t("planets.invest_button") }}
                </button>
              </div>
              <div class="mr-auto pl-3 order-lg-3 order-2">
                <p class="smaller text-white mt-3" v-if="!investAmount">
                  * {{ trxPercent }}% {{ $t("planets.in") }} TRX
                  {{ $t("planets.and") }} {{ mtrPercent }}%
                  {{ $t("planets.in") }} MTR {{ $t("planets.per_day") }}
                </p>
                <p class="smaller text-white mt-3" v-else>
                  * {{ dailyProfit }} TRX + {{ dailyProfit }} MTR
                  {{ $t("planets.per_day") }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <!-- </div> -->
</template>

<script>
export default {
  data() {
    return {
      investAmount: null,
    };
  },
  props: [
    "shadow",
    "img",
    "title",
    "percent",
    "btnClass",
    "planetClass",
    "profit",
    "days",
    "totalPercent",
    "trxPercent",
    "mtrPercent",
    "invest",
    "balance",
    "fromMtr",
    "toMtr",
  ],
  computed: {
    dailyProfit() {
      return (this.percent * this.investAmount) / 100;
    },
  },
};
</script>
