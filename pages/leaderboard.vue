<template>
  <section class="animate__animated animate__fadeInUp">
    <section class="top-block-section">
      <div class="container">
        <div class="row">
          <div class="col-lg-11 m-auto">
            <div class="top-block justify-content-center">
              <div class="top-block-content">
                <div class="mt-lg-0 px-0 px-lg-auto order-lg-1 order-2">
                  <p class="top-block-border-title">
                    {{ $t("header.title_until") }}
                  </p>
                  <div class="top-block-border second">
                    <div class="line"></div>
                    <div class="top-block-border second-body">
                      <countdown :initial-time="stats.secsUntilRewards" />
                    </div>
                    <div
                      class="top-block-border second-footer text-gradient-warning w-100"
                    >
                      <span class="time-item">{{
                        $t("header.time.hour")
                      }}</span>
                      <span class="time-item">{{ $t("header.time.min") }}</span>
                      <span class="time-item">{{ $t("header.time.sec") }}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div class="top-block-content">
                <div class="order-1">
                  <p class="top-block-border-title">
                    {{ $t("header.reward_pool") }}
                  </p>
                  <div class="top-block-border first p-0">
                    <div class="line"></div>
                    <div class="top-block-border second-body d-flex">
                      <div class="total-invest">
                        <i-count-up
                          :delay="1000"
                          :end-val="stats.dailyPool"
                          :options="{ separator: ',' }"
                        />
                        MTR
                      </div>
                    </div>
                    <div
                      class="top-block-border second-footer text-gradient-warning"
                    >
                      <i-count-up
                        :delay="1000"
                        :end-val="stats.dailyPool / 5"
                        :options="{ separator: ',' }"
                      />
                      MTR per pool
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              v-for="(planet, index) of planets"
              :key="index"
              class="mb-5 bg-dark"
            >
              <div class="d-xl-flex">
                <div
                  class="border shadow-none text-center p-3 h-100"
                  :class="planet.shadow"
                >
                  <div class="square-block m-auto" style="width: 127px">
                    <img
                      :src="planet.img"
                      class="square-img"
                      :class="planet.planetClass"
                    />
                  </div>
                  <p class="planet-block-title">{{ planet.title }}</p>
                </div>
                <div class="w-100 border border-left-xl-0">
                  <h5 class="title m-0 p-3 border-bottom">Top Sponsors</h5>
                  <div class="table-responsive">
                    <table class="table table-statistics mb-0">
                      <tr
                        v-for="l in topSponsors[index]"
                        :key="l.id"
                      >
                        <td class="font-weight-normal">
                          <span class="text-gradient-warning-border">
                            {{ l.addr.slice(0, 6) }}....{{ l.addr.slice(-4) }}
                          </span>
                        </td>
                        <td class="text-xl-right text-center">
                          <i-count-up
                            :delay="1000"
                            :end-val="l.amt"
                            :options="{ separator: ',' }"
                          />
                        </td>
                        <td class="text-nowrap text-right">
                          <i-count-up
                            :delay="1000"
                            :end-val="rewardByPlace(l.id)"
                            :options="{ separator: ',' }"
                          />
                          MTR
                        </td>
                      </tr>
                    </table>
                  </div>
                </div>
                <div class="w-100 border border-left-xl-0">
                  <h5 class="title m-0 p-3 border-bottom">top investors</h5>
                  <div class="table-responsive">
                    <table class="table table-statistics mb-0">
                      <tr
                        v-for="l in topInvestors[index]"
                        :key="l.id"
                      >
                        <td class="font-weight-normal">
                          <span class="text-gradient-warning-border">
                            {{ l.addr.slice(0, 6) }}....{{ l.addr.slice(-4) }}
                          </span>
                        </td>
                        <td class="text-xl-right text-center">
                          <i-count-up
                            :delay="1000"
                            :end-val="l.amt"
                            :options="{ separator: ',' }"
                          />
                        </td>
                        <td class="text-nowrap text-right">
                          <i-count-up
                            class=""
                            :delay="1000"
                            :end-val="rewardByPlace(l.id)"
                            :options="{ separator: ',' }"
                          />
                          MTR
                        </td>
                      </tr>
                    </table>
                  </div>
                </div>
              </div>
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
      topSponsors: "stats/topSponsors",
      topInvestors: "stats/topInvestors",
    }),
  },
  async mounted() {
    await this.loadStats();
    await this.loadLeaderboard();
  },

  methods: {
    ...mapActions({
      loadStats: "stats/load",
      loadLeaderboard: "stats/loadLeaderboard",
    }),
    rewardByPlace(i) {
      const percent = [50, 30, 20][i];
      return ((this.stats.dailyPool / 5) * percent) / 100 / 10 / 2;
    },
  },
};
</script>
<style lang="scss" scoped>
.table td {
  width: calc(100% / 3);
}
.w {
  &-lg-50 {
    @include media-breakpoint-up(lg) {
      width: 50%;
    }
  }
  &-30 {
    width: calc(100% / 3);
  }
}
.border {
  &-left {
    &-lg-0 {
      @include media-breakpoint-up(lg) {
        border-left: 0 !important;
      }
    }
  }
  &,
  &-top,
  &-bottom {
    border-color: $table-border-color !important;
  }
}
.planet-block-title {
  font-size: 20px;
}

.top-block {
  background-image: initial;
  min-height: auto;
  margin-top: 0;
  margin-bottom: 0;
  @include media-breakpoint-up(xxl) {
    margin-top: 60px;
  }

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
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 115px;
    width: 300px;
    margin: auto;
    &.second-body,
    &.second-footer {
      margin: 0;
      height: auto;
      max-width: initial;
      width: 100%;
    }
    & .total-invest {
      width: 260px;
      display: inline-block;
      // @include media-breakpoint-up(sm) {
      //   width: 400px;
      // }
    }
    &.second {
      margin-bottom: 50px;
      width: 300px;
      @include media-breakpoint-up(md) {
        // min-width: 335px;
        margin-bottom: 112px;
      }
      &:before {
        content: none;
        right: 100%;
        bottom: 50%;
        left: auto;
        top: auto;
        width: 113px;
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
        background-size: auto, 28px 1px, 1px 34px;
        @include media-breakpoint-up(xxl) {
          content: "";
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
          content: "";
        }
      }
    }
  }
}
</style>
