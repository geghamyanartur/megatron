<template>
  <section>
    <section class="top-block-section">
      <div class="container">
        <div class="text-center">
          <h1 class="top-block-title animate__animated animate__fadeInUp">
            {{ $t("header.get") }}
            <span class="text-gradient-warning"> 1.5% - 4% </span>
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
            <div class="mt-5 order-1 animate__animated animate__fadeInUp">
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
              class="mt-lg-0 order-2 mt-5 animate__animated animate__fadeInUp"
            >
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
              class="mt-lg-0 px-0 px-lg-auto order-lg-1 order-2 mt-5 animate__animated animate__fadeInUp"
            >
              <p class="top-block-border-title m-0">
                {{ $t("header.title_until") }}
              </p>
              <nuxt-link
                to="/leaderboard"              
                class="text-gradient-warning-border mb-2 btn-lg p-0 border-0 text-capitalize"
              >
                  View leaderboard
              </nuxt-link>
              <nuxt-link to="/leaderboard" class="top-block-border second">
                <div class="line"></div>
                <div class="top-block-border second-body">
                  <countdown :initial-time="stats.secsUntilRewards" />
                </div>
                <div
                  class="top-block-border second-footer text-gradient-warning"
                >
                  <span class="time-item">{{ $t("header.time.hour") }}</span>
                  <span class="time-item">{{ $t("header.time.min") }}</span>
                  <span class="time-item">{{ $t("header.time.sec") }}</span>
                </div>
              </nuxt-link>
            </div>
            <div
              class="mt-lg-4 px-0 px-lg-auto mt-5 order-lg-2 order-1 animate__animated animate__fadeInUp"
            >
              <p class="top-block-border-title">
                {{ $t("header.title_withdrawals") }}
              </p>
              <div class="top-block-border fourth">
                <i-count-up
                  :delay="1000"
                  :end-val="stats.totalWithdrawn"
                  :options="{ separator: ',' }"
                />
                MTR
                <!-- {{ stats.totalWithdrawn.toLocaleString() }} -->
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
          <div class="col-md-10 col-md-8 col-xl-7 m-auto">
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
                      class="text-gradient-warning-border text-capitalize pb-1"
                    >
                      {{ $t("card.dashboard") }}
                    </nuxt-link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-12">
            <div class="card">
              <div class="card-body">
                <div class="row">
                  <div class="col-lg-4 text-center">
                    <div class="image-content">
                      <img
                        src="~/assets/images/icon/shield-done.svg"
                        class="image-content-img"
                        alt=""
                      />
                    </div>
                    <h5 class="title">{{ $t("card.title_projects") }}</h5>
                    <p class="small">
                      {{ $t("card.title_projects_text") }}
                    </p>
                  </div>
                  <div class="col-lg-4 text-center">
                    <div class="image-content">
                      <img
                        src="~/assets/images/icon/bookmark.svg"
                        class="image-content-img"
                        alt=""
                      />
                    </div>
                    <h5 class="title">{{ $t("card.title_dividend") }}</h5>
                    <p class="small">
                      {{ $t("card.title_dividend_text") }}
                    </p>
                  </div>
                  <div class="col-lg-4 text-center">
                    <div class="image-content">
                      <img
                        src="~/assets/images/icon/user.svg"
                        class="image-content-img"
                        alt=""
                      />
                    </div>
                    <h5 class="title">{{ $t("card.title_referral") }}</h5>
                    <p class="small">
                      {{ $t("card.title_referral_text") }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <transformer @claim-all="claimAll" />

    <faq-section id="faq" />

    <div class="modal" :class="{ open: !!message }" tabindex="-1" role="dialog">
      <div class="modal-dialog modal-dialog-centered" role="document">
        <div class="modal-content">
          <div class="modal-body">
            <h5 class="mt-3">{{ messageTitle }}</h5>
            <p v-html="messageBody">
              {{ messageBody }}
              <br />
              <a
                v-if="txid"
                :href="`https://tronscan.org/#/transaction/${txid}`"
                target="_blank"
                rel="noopener norefferer"
              >
                TxId: {{ txid.substr(0, 10) }}...
              </a>
            </p>
          </div>
          <div v-if="messageCloseable" class="modal-footer">
            <button
              type="button"
              class="btn btn-secondary"
              @click="
                message = null;
                txid = null;
              "
            >
              {{ $t("ok") }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script>
import { mapGetters, mapActions } from "vuex";
import player from "~/mixins/player";
import Countdown from "~/components/Countdown";
import Planets from "~/components/Planets";

import FaqSection from "@/components/FaqSection";
import Transformer from "@/components/Transformer";

import ICountUp from "vue-countup-v2";

const MESSAGES = {
  NO_TRONWEB: {
    title: "Please install Tron Wallet",
    body:
      '<a href="https://www.tronlink.org/" target="_blank">www.tronlink.org</a>',
    closeable: true,
  },
  NO_CONNECTION: {
    title: "Please activate Tron Wallet",
    body: "",
    closeable: true,
  },
  WRONG_NETWORK: {
    title: "Please Switch to supported network",
    body: "",
    closeable: true,
  },
  CONFIRM: {
    title: "Please confirm the poped up transaction",
    body: "",
    closeable: false,
  },
  WAIT: {
    title: "Please wait...",
    body: "Waiting for the transaction confirmation",
    closeable: false,
  },
  CANCELLED: {
    title: "Ooops...",
    body: "Transaction has been cancelled",
    closeable: true,
  },
  INVESTED: {
    title: "Congrats!",
    body: "You've successfully joined",
    closeable: true,
  },
  WITHDRAWN: {
    title: "Congrats!",
    body: "You've successfully claimed your income!",
    closeable: true,
  },
};

export default {
  components: {
    Countdown,
    ICountUp,
    Planets,
    FaqSection,
    Transformer,
  },
  mixins: [player],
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
  computed: {
    ...mapGetters({
      isConnected: "auth/isConnected",
      stats: "stats/data",
    }),
    messageTitle() {
      return MESSAGES[this.message]?.title;
    },
    messageBody() {
      return MESSAGES[this.message]?.body;
    },
    messageCloseable() {
      return MESSAGES[this.message]?.closeable;
    },
  },
  async mounted() {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get("r")) {
      await this.$localForage.setItem("r", urlParams.get("r"));
    }
    this.loadStats();
    this.scrollToFAQ();
  },

  methods: {
    ...mapActions({
      loadStats: "stats/load",
    }),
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
    scrollToFAQ() {
      if (location.hash == "#faq") {
        let element = document.getElementById("faq");
        setTimeout(function () {
          element.scrollIntoView(true);
        }, 1000);
      } else if (location.hash == "#investPacks") {
        let element = document.getElementById("investPacks");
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

// .total-wtd {
//   font-size: 30px;
//   @media (min-width: 576px) {
//     font-size: 36px;
//   }
//   line-height: 143%;
// }
</style>
