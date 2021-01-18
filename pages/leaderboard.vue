<template>
  <section class="animate__animated animate__fadeInUp">
    <section class="top-block-section">
      <div class="container">
        <div class="row">
          <div class="col-12">
            <div class="top-block justify-content-center">
              <div class="top-block-content">
                <div
                  class="mt-lg-0 px-0 px-lg-auto order-lg-1 order-2"
                >
                  <p class="top-block-border-title">
                    {{ $t("header.title_until") }}
                  </p>
                  <div class="top-block-border second">
                    <div class="line"></div>
                    <div class="top-block-border second-body">
                      <countdown :initial-time="stats.secsUntilRewards" />
                    </div>
                    <div
                      class="top-block-border second-footer text-gradient-warning"
                    >
                      {{ $t("header.time") }}
                    </div>
                  </div>
                </div>
              </div>
              <div class="top-block-content">
                <div class="order-1">
                  <p class="top-block-border-title">
                    {{ $t("header.title_invested") }}
                  </p>
                  <div class="top-block-border first p-0">
                    <div class="line"></div>
                    <div class="top-block-border second-body py-0 d-flex">
                      <div class="total-invest">
                        <i-count-up
                          :delay="3000"
                          :end-val="stats.totalInvestment"
                          :options="{ separator: ',' }"
                        />
                        MTR
                      </div>
                    </div>
                    <div
                      class="top-block-border second-footer text-gradient-warning"
                    >
                      459 479 MTR per pool
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              v-for="(planet, index) of planets"
              :key="index"
              class="table-responsive mb-5"
            >
              <table class="table table-bordered border bg-dark mb-0">
                <tbody>
                  <tr>
                    <th
                      rowspan="4"
                      class="text-center shadow-none p-0"
                      :class="planet.shadow"
                    >
                      <div class="m-auto " style="width: 95px">
                        <div class="square-block">
                          <img
                            :src="planet.img"
                            alt=""
                            class="square-img"
                            :class="planet.planetClass"
                          />
                        </div>
                        <p class="planet-block-title">{{ planet.title }}</p>
                      </div>
                    </th>
                    <th>Top Sponsors</th>
                    <th>Top investors</th>
                  </tr>
                  <tr>
                    <td>
                      <span v-if="address" class="text-gradient-warning-border">
                        {{ address.slice(0, 6) }}....{{
                          address.slice(-4, address.length)
                        }}
                      </span>
                      <span class="mx-4">3</span>
                      1900MTR
                    </td>
                    <td>
                      <span v-if="address" class="text-gradient-warning-border">
                        {{ address.slice(0, 6) }}....{{
                          address.slice(-4, address.length)
                        }}
                      </span>
                      <span class="mx-4">3</span>
                      1900MTR
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <span v-if="address" class="text-gradient-warning-border">
                        {{ address.slice(0, 6) }}....{{
                          address.slice(-4, address.length)
                        }}
                      </span>
                      <span class="mx-4">4</span>
                      1900MTR
                    </td>
                    <td>
                      <span v-if="address" class="text-gradient-warning-border">
                        {{ address.slice(0, 6) }}....{{
                          address.slice(-4, address.length)
                        }}
                      </span>
                      <span class="mx-4">4</span>
                      1900MTR
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <span v-if="address" class="text-gradient-warning-border">
                        {{ address.slice(0, 6) }}....{{
                          address.slice(-4, address.length)
                        }}
                      </span>
                      <span class="mx-4">6</span>
                      1900MTR
                    </td>
                    <td>
                      <span v-if="address" class="text-gradient-warning-border">
                        {{ address.slice(0, 6) }}....{{
                          address.slice(-4, address.length)
                        }}
                      </span>
                      <span class="mx-4">6</span>
                      1900MTR
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  </section>
</template>
<script>
import { mapGetters, mapActions } from "vuex";
import player from "~/mixins/player";
import Countdown from "~/components/Countdown";
import { PLANETS } from "@/constants/planets.js";

import ICountUp from "vue-countup-v2";

export default {
  components: {
    Countdown,
    ICountUp,
  },
  mixins: [player],
  data() {
    return {
      planets: PLANETS,
    };
  },
  computed: {
    ...mapGetters({
      isConnected: "auth/isConnected",
      stats: "stats/data",
    }),
  },
  async mounted() {
    this.loadStats();
  },

  methods: {
    ...mapActions({
      loadStats: "stats/load",
    }),
  },
};
</script>
<style lang="scss" scoped>
  .planet-block-title {
    font-size: 14px;
  }

  .table {
    th {
      font-size: 18px;
    }
    th,td {
      padding: 11px 32px;
    }
  }

  .top-block {
    background-image: initial;
    min-height: auto;
    margin-bottom: 0;
    &-content {
      &:first-child {
        @include media-breakpoint-up(lg) {
          margin-right: 75px;
        }
        @include media-breakpoint-up(xxl) {
          margin-right: 175px;
        }
      }
    }
    &-border {
      & .total-invest {
      width: 235px;
      display: inline-block;
      @include media-breakpoint-up(sm) {
        width: 400px;
      }
    }
      &.second {
        margin-bottom: 50px;
        @include media-breakpoint-up(md) {
          min-width: 425px;
          margin-bottom: 112px;
        }
        &:before {
          content: none;
          right: 100%;
          bottom: 50%;
          left: auto;
          top: auto;
          width: 97px;
          height: 140px;
          background-image: radial-gradient(
              30px circle at 15px 15px,
              #adb6cc 13%,
              black 17%,
              black 41%,
              #adb6cc 47%,
              transparent 50.2%
            ),
            linear-gradient(to right, #adb6cc 50%, rgba(255, 255, 255, 0) -8%),
            linear-gradient(#adb6cc 50%, rgba(255, 255, 255, 0) -8%);

          background-position: top, bottom, 15px;
          @include media-breakpoint-up(xxl) {
            content: '';
          } 
        }
      }
      &.first {
        margin-bottom: 112px;
        & .second-footer {
          text-align-last: initial;
        }
        &:before {
          content: none;
          width: 70px;
          height: 131px;
          left: 105%;
          transform: skew(-15deg);
          bottom: 50%;
          top: auto;
          background-image: radial-gradient(
              13px circle at calc(100% - 7px) 7px,
              rgba(165, 64, 17) 40%,
              transparent 50.2%
            ),
            linear-gradient(to right, #a54011 72%, rgba(255, 255, 255, 0) -8%),
            linear-gradient(#a54011 56%, rgba(231, 230, 230, 0) -8%);
          background-position: bottom right, 100% calc(100% - 11px),
            calc(100% - 7px);
          @include media-breakpoint-up(xxl) {
            content: '';
          } 
        }
      }
    }
  }
</style>
