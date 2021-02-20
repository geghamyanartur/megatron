<template>
  <section>
    <section class="top-block-section">
      <div class="container">
        <div class="text-center">
          <!-- <button
            class="btn btn-danger-second mb-5 btn-unlock-wallet rounded font-weight-bold mt-lg-0 mt-2 text-nowrap"
            type="button"
            @click="$nuxt.$emit('openWheelPopup')"
          >
            Open Wheel popup
          </button> -->
          <h1 class="top-block-title animate__animated animate__fadeInUp">
            {{ $t("header.get") }}
            <span class="text-gradient-orange"> 1.5% - 4% </span>
            {{ $t("header.per_day") }}
          </h1>
          <p class="top-block-text animate__animated animate__fadeInUp">
            {{ $t("header.title") }}
          </p>
          <button
            class="btn btn-danger-second btn-lg rounded text-uppercase font-helvetica-book"
            v-scroll-to="{
              el: '#investPacks',
              container: '#__nuxt',
            }"
          >
            {{ $t("header.button") }}
          </button>
        </div>
        <div class="top-block">
          <div class="top-block-content">
            <div 
              v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
              class="mt-5 order-1 animate__animated animated">
              <p class="top-block-border-title">
                {{ $t("header.title_invested") }}
              </p>
              <div class="top-block-border first">
                <div class="total-invest">
                  <i-count-up
                    :delay="1000"
                    :end-val="stats.totalInvestment"
                    :options="{ separator: ',' }"
                  />
                  MTR
                </div>
                <!-- {{stats.totalInvestment.toLocaleString()}}-->
              </div>
            </div>
            <div 
              v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
              class="mt-lg-0 order-2 mt-5 animate__animated animated">
              <p class="top-block-border-title">
                {{ $t("header.title_users") }}
              </p>
              <div class="top-block-border third">
                <i-count-up
                  :delay="1000"
                  :end-val="stats.totalUsers"
                  :options="{ separator: ',' }"
                />
              </div>
            </div>
          </div>
          <div class="top-block-content">
            <div
              v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
              class="mt-lg-0 px-0 px-lg-auto order-lg-1 order-2 mt-5 animate__animated animated"
            >
              <p class="top-block-border-title m-0">
                {{ $t("header.title_until") }}
              </p>
              <nuxt-link
                to="/leaderboard"
                class="text-gradient-orange-border mb-3 btn-sm p-0 border-0 text-capitalize"
              >
                {{ $t("header.leaderboard") }}
              </nuxt-link>
              <nuxt-link to="/leaderboard" class="top-block-border second">
                <div class="line"></div>
                <div class="top-block-border second-body">
                  <countdown :initial-time="stats.secsUntilRewards" />
                </div>
                <div
                  class="top-block-border second-footer text-gradient-orange"
                >
                  <span class="time-item">{{ $t("header.time.hour") }}</span>
                  <span class="time-item">{{ $t("header.time.min") }}</span>
                  <span class="time-item">{{ $t("header.time.sec") }}</span>
                </div>
              </nuxt-link>
            </div>
            <div
              v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
              class="mt-lg-4 px-0 px-lg-auto mt-5 order-lg-2 order-1 animate__animated animated"
            >
              <p class="top-block-border-title">
                {{ $t("header.title_withdrawals") }}
              </p>
              <div class="top-block-border fourth">
                <div class="total-invest">
                  <i-count-up
                    :delay="1000"
                    :end-val="stats.totalWithdrawn"
                    :options="{ separator: ',' }"
                  />
                  MTR
                </div>
              </div>
            </div>
          </div>
          <img
            src="~/assets/images/planet.png"
            class="top-block-background animate__animated animate__fadeIn d-lg-block"
            alt=""
          />
        </div>
      </div>
    </section>

    <section class="planet-block" id="investPacks">
      <div class="container">
        <div class="row">
          <div class="col-12">
            <h3 class="title mb-lg-n5 mt-5">{{ $t("title") }}</h3>
            <planets :onInvest="invest" :isAllVisible="isAllVisible" />
          </div>
        </div>
        <div class="d-block d-lg-none text-center mt-2">
          <button
            class="btn mt-5"
            @click="isAllVisible = true"
            :class="{ 'd-none': isAllVisible }"
          >
            {{ $t("view_all") }}
          </button>
        </div>
      </div>
    </section>

    <section class="hero-block">
      <div class="container">
        <div class="row">
          <div
            v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
            class="col-md-10 col-md-8 col-xl-7 m-auto animate__animated animated"
          >
            <div class="circled-tron">
              <div class="card px-md-3">
                <div class="card-body text-center px-md-5">
                  <img
                    src="~/assets/images/circled-tron.png"
                    class="circled-tron-img"
                    alt=""
                  />
                  <h4 class="hero-block-title">{{ $t("card.investments") }}</h4>
                  <div class="hero-block-text-content">
                    <p>{{ $t("card.my_total") }}</p>
                    <p>
                      <i-count-up
                        :delay="1000"
                        :end-val="player.totalInvestment"
                        :options="{ separator: ',' }"
                      />
                      MTR
                    </p>
                    <!-- {{ player.totalInvestment }} -->
                  </div>
                  <div class="hero-block-text-content mb-md-5">
                    <p>{{ $t("card.total_dividends") }}</p>
                    <p>
                      <i-count-up
                        :delay="1000"
                        :end-val="player.totalWithdrawn"
                        :options="{ separator: ',' }"
                      />
                      MTR
                    </p>
                  </div>
                  <div>
                    <nuxt-link
                      to="/dashboard"
                      class="text-gradient-orange-border text-capitalize mb-3 pb-1"
                    >
                      {{ $t("card.dashboard") }}
                    </nuxt-link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <transformer @claim-all="claimAll" />

    <section 
      v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
      class="wheel-section animate__animated animated"
    >
      <div class="container">
        <div class="row">
          <div class="col-md-10 m-auto px-lg-4">
            <div class="card shadow-danger flex-sm-row align-items-center">
              <div class="col-5 col-md-4 col-lg-3 mr-auto pl-0 pr-lg-4 pr-3">
                <img class="w-100" src="~assets/images/half-wheel.png"/>
              </div>
              <div
                class="card-body pl-lg-3 pl-sm-0 d-flex pr-4 flex-lg-row flex-column justify-content-start align-items-center"
              >
                <div
                  class="text-uppercase mr-xl-5 mr-sm-auto my-3"
                >
                  <h2 class="">Try your luck &</h2>
                  <h2 class="text-gradient-orange font-weight-bold">
                    win 400% TRX
                  </h2>
                  <h2>instantly</h2>
                </div>
                <div class="ml-lg-2 mb-3 mt-lg-3 mr-sm-auto">
                  <nuxt-link
                    class="btn btn-danger-second text-nowrap px-5 py-3 rounded text-uppercase"
                    to="/wheel"
                  >
                    try Now!
                  </nuxt-link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <faq-section id="faq" />

  </section>
</template>
<script>
import player from "~/mixins/player";
import stats from "~/mixins/stats";

export default {
  mixins: [player, stats],

  data() {
    return {
      isAllVisible: false,
      amount: 2000,
      message: null,
      txid: null,
      nextRound: null,
      roundId: 0,
      referrer: "TAKAT24Bgi9pczxPkPXLnmrtQNcB2yEakW",
    };
  },

  async mounted() {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get("r")) {
      await this.$localForage.setItem("r", urlParams.get("r"));
    }
    this.loadStats();
    this.scrollToHashElement(window.location.hash);
    this.$nuxt.$emit("openWheelPopup");
  },

  methods: {
    claimAll() {
      this.$contracts.megatron().withdraw().send({
        from: this.address,
        feeLimit: 4e8,
      });
    },

    async invest(planId, amount) {
      this.$nuxt.$emit("openWaitingPopup");
      let referrer = await this.$localForage.getItem("r");
      if (this.player?.totalInvested > 0) {
        referrer = this.player?.referrer;
      } else if (referrer) {
        const refer = await this.$contracts
          .megatron()
          .investors(referrer)
          .call({
            from: this.address,
          });
        if (refer.totalInvested.toNumber() === 0) {
          referrer = undefined;
        }
      }
      if (!referrer) {
        referrer = "T9yD14Nj9j7xAB4dbGeiX9h8unkKHxuWwb";
      }
      try {
        await this.$contracts
          .megatron()
          .invest(referrer, this.$tronWeb().toSun(amount), planId)
          .send({
            from: this.address,
            feeLimit: 4e8,
          });
        setTimeout(() => {
          this.$nuxt.$emit("openWaitingPopup");
          this.$router.push("/dashboard");
        }, 2000);
      } catch (e) {
        this.$nuxt.$emit("openWaitingPopup");
        console.error(e);
      }
    },

    scrollToHashElement(hash) {
      hash = hash.slice(1);
      let element = document.getElementById(hash);
      if (element) {
        setTimeout(function () {
          element.scrollIntoView(true);
        }, 1000);
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.fade-enter-active,
.fade-leave-active {
  transition: 0.5s;
}

.fade-enter,
.fade-leave-to {
  min-height: 0;
}

.modal {
  display: block;
  visibility: hidden;
  background: transparent;
  background: rgba(0, 0, 0, 0.5);
  color: #222;
  /* transform: scale(0); */
  transition: transform 0.1s;

  &-dialog {
    transform: scaleX(0);
    transition: 0.3s ease;
  }

  &-content {
    border: 0;
    border-radius: 0 15px 0 15px;
  }

  &.open {
    visibility: visible;
    background: rgba(0, 0, 0, 0.5);
    /* transform: scale(1); */

    .modal-dialog {
      transform: scaleX(1);
      transition-delay: 0.3s;
    }
  }
}

.ref-link-input {
  appearance: none;
  border: 0;
  background: transparent;
  color: #fff;
  width: 100%;

  &:hover,
  &:focus {
    border: 0;
    outline: 0;
  }
}

.visible {
  display: block;
}

.top-block-border {
  @include media-breakpoint-up(sm) {
    min-width: 290px;
  }
  &.third {
    min-width: 290px;
  }
}

.wheel-section {
  margin-bottom: 100px;
  @include media-breakpoint-up(md) {
    margin-bottom: 260px;
  }
}
</style>
