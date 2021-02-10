<template>
  <form v-inview:animate="'animate__fadeInUp'" @submit.prevent="$emit('enter')">
    <div class="card" :class="planet.shadow">
      <div class="card-body">
        <div class="row justify-content-end">
          <div
            class="col-xl-4 col-lg-5 col-md-7 col-sm-9 col-10 text-center mx-auto"
          >
            <div class="square-block" :class="wheelClass">
              <div class="square-box"></div>

              <div class="square-box">
                <div v-for="n in 5" :key="n" class="user-number">
                  {{ n }}
                </div>
              </div>

              <div class="square-box">
                <div v-for="n in 5" :key="n" class="polygon">
                  <p class="mb-2 user-address" v-if="players[n - 2]">
                    <small
                      >{{ players[n - 2].slice(0, 5) }}...{{
                        players[n - 2].slice(-5)
                      }}</small
                    >
                  </p>
                  <div class="user-avatar-content square-block">
                    <img
                      v-if="players[n - 2]"
                      :src="$identicon(players[n - 2])"
                      class="user-avatar square-img"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-xl-8 col-lg-7 col-sm-10 mx-auto">
            <div class="planet-block-border">
              <h5 class="planet-block-title">
                {{ planet.title }} {{ $t("spinner.wheel") }}
              </h5>
              <div class="planet-block-group justify-content-between">
                <div class="mr-2">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M9.99157 19.949C4.66666 19.9444 0.279332 15.7679 0.0127405 10.4497C-0.253851 5.13142 3.69381 0.537084 8.99157 0V4.04C5.98219 4.54858 3.83548 7.23721 4.00571 10.2845C4.17594 13.3318 6.60875 15.7646 9.65606 15.9349C12.7034 16.1051 15.392 13.9584 15.9006 10.949H19.9406C19.4204 16.0555 15.1235 19.9421 9.99057 19.949H9.99157ZM19.9416 8.949H15.9016C15.476 6.4347 13.506 4.46506 10.9916 4.04V0C15.7186 0.483982 19.4561 4.22098 19.9406 8.948L19.9416 8.949Z"
                      fill="url(#paint0_linear)"
                    />
                    <defs>
                      <linearGradient
                        id="paint0_linear"
                        x1="0.458429"
                        y1="1.28703"
                        x2="-1.42212"
                        y2="19.4267"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stop-color="#E6FAFF" />
                        <stop offset="0.350623" stop-color="#D2E3FE" />
                        <stop offset="1" stop-color="#AAB1FD" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <p class="mb-0">{{ $t("spinner.entry") }}</p>
                  <p class="planet-block-border-text">
                    <i-count-up
                      class="font-weight-bold"
                      :delay="1000"
                      :end-val="planet.entry"
                      :options="{ separator: ',' }"
                    />
                    TRX
                  </p>
                </div>
                <div class="mr-2">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M10 20C4.47715 20 0 15.5228 0 10C0 4.47715 4.47715 0 10 0C15.5228 0 20 4.47715 20 10C19.9939 15.5203 15.5203 19.9939 10 20ZM9 2.062C5.72604 2.47603 3.04227 4.85789 2.24231 8.05949C1.44234 11.2611 2.69036 14.6254 5.38479 16.5307C8.07922 18.436 11.6671 18.4913 14.419 16.67L14.319 16.741L14.413 16.676L14.472 16.635L14.536 16.59L14.552 16.579L14.561 16.572L9.433 11.442C9.15437 11.1585 8.99879 10.7765 9 10.379V2.062ZM11.829 11L16.056 15.227L16.063 15.219L16.068 15.213L16.058 15.224C17.0896 14.0335 17.744 12.5633 17.938 11H11.829ZM11 2.062V9H17.938C17.4815 5.37411 14.6259 2.51851 11 2.062Z"
                      fill="url(#paint0_linear)"
                    />
                    <defs>
                      <linearGradient
                        id="paint0_linear"
                        x1="0.459772"
                        y1="1.29032"
                        x2="-1.4249"
                        y2="19.4766"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stop-color="#E6FAFF" />
                        <stop offset="0.350623" stop-color="#D2E3FE" />
                        <stop offset="1" stop-color="#AAB1FD" />
                      </linearGradient>
                    </defs>
                  </svg>

                  <p class="mb-0">{{ $t("spinner.prize") }}</p>
                  <p class="planet-block-border-text">
                    <i-count-up
                      class="font-weight-bold"
                      :delay="1000"
                      :end-val="planet.entry * 4"
                      :options="{ separator: ',' }"
                    />
                    TRX
                  </p>
                </div>
                <div class="">
                  <svg
                    width="20"
                    height="18"
                    viewBox="0 0 20 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M7 0C4.23858 0 2 2.23858 2 5C2 7.76142 4.23858 10 7 10C9.76142 10 12 7.76142 12 5C12 2.23858 9.76142 0 7 0ZM4 5C4 3.34315 5.34315 2 7 2C8.65685 2 10 3.34315 10 5C10 6.65685 8.65685 8 7 8C5.34315 8 4 6.65685 4 5Z"
                      fill="url(#paint0_linear)"
                    />
                    <path
                      d="M14.9084 5.21828C14.6271 5.07484 14.3158 5.00006 14 5.00006V3.00006C14.6316 3.00006 15.2542 3.14956 15.8169 3.43645C15.8789 3.46805 15.9399 3.50121 16 3.5359C16.4854 3.81614 16.9072 4.19569 17.2373 4.65055C17.6083 5.16172 17.8529 5.75347 17.9512 6.37737C18.0496 7.00126 17.9987 7.63958 17.8029 8.24005C17.6071 8.84053 17.2719 9.38611 16.8247 9.83213C16.3775 10.2782 15.8311 10.6119 15.2301 10.8062C14.6953 10.979 14.1308 11.037 13.5735 10.9772C13.5046 10.9698 13.4357 10.9606 13.367 10.9496C12.7438 10.8497 12.1531 10.6038 11.6431 10.2319L11.6421 10.2311L12.821 8.61557C13.0761 8.80172 13.3717 8.92477 13.6835 8.97474C13.9953 9.02471 14.3145 9.00014 14.615 8.90302C14.9155 8.80591 15.1887 8.63903 15.4123 8.41602C15.6359 8.19302 15.8035 7.92024 15.9014 7.62001C15.9993 7.31978 16.0247 7.00063 15.9756 6.68869C15.9264 6.37675 15.8041 6.08089 15.6186 5.82531C15.4331 5.56974 15.1898 5.36172 14.9084 5.21828Z"
                      fill="url(#paint1_linear)"
                    />
                    <path
                      d="M17.9981 18C17.9981 17.475 17.8947 16.9551 17.6938 16.47C17.4928 15.9849 17.1983 15.5442 16.8271 15.1729C16.4558 14.8017 16.0151 14.5072 15.53 14.3062C15.0449 14.1053 14.525 14.0019 14 14.0019V12C14.6821 12 15.3584 12.1163 16 12.3431C16.0996 12.3783 16.1983 12.4162 16.2961 12.4567C17.0241 12.7583 17.6855 13.2002 18.2426 13.7574C18.7998 14.3145 19.2417 14.9759 19.5433 15.7039C19.5838 15.8017 19.6217 15.9004 19.6569 16C19.8837 16.6416 20 17.3179 20 18H17.9981Z"
                      fill="url(#paint2_linear)"
                    />
                    <path
                      d="M14 18H12C12 15.2386 9.76142 13 7 13C4.23858 13 2 15.2386 2 18H0C0 14.134 3.13401 11 7 11C10.866 11 14 14.134 14 18Z"
                      fill="url(#paint3_linear)"
                    />
                    <defs>
                      <linearGradient
                        id="paint0_linear"
                        x1="0.459772"
                        y1="1.16129"
                        x2="-1.0699"
                        y2="17.562"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stop-color="#E6FAFF" />
                        <stop offset="0.350623" stop-color="#D2E3FE" />
                        <stop offset="1" stop-color="#AAB1FD" />
                      </linearGradient>
                      <linearGradient
                        id="paint1_linear"
                        x1="0.459772"
                        y1="1.16129"
                        x2="-1.0699"
                        y2="17.562"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stop-color="#E6FAFF" />
                        <stop offset="0.350623" stop-color="#D2E3FE" />
                        <stop offset="1" stop-color="#AAB1FD" />
                      </linearGradient>
                      <linearGradient
                        id="paint2_linear"
                        x1="0.459772"
                        y1="1.16129"
                        x2="-1.0699"
                        y2="17.562"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stop-color="#E6FAFF" />
                        <stop offset="0.350623" stop-color="#D2E3FE" />
                        <stop offset="1" stop-color="#AAB1FD" />
                      </linearGradient>
                      <linearGradient
                        id="paint3_linear"
                        x1="0.459772"
                        y1="1.16129"
                        x2="-1.0699"
                        y2="17.562"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stop-color="#E6FAFF" />
                        <stop offset="0.350623" stop-color="#D2E3FE" />
                        <stop offset="1" stop-color="#AAB1FD" />
                      </linearGradient>
                    </defs>
                  </svg>

                  <p class="mb-0">{{ $t("spinner.user") }}</p>
                  <p class="planet-block-border-text">
                    <span class="font-weight-bold">{{ players.length }}</span
                    >/5
                  </p>
                </div>
              </div>

              <div class="input-group mb-3">
                <div class="input-group-button order-lg-2 order-3">
                   
                  <img
                    v-if="address"
                    :src="$identicon(address)"
                    class="rounded-circle mr-3 d-inline-block"
                    style="width: 32px"
                  />
                  <div v-if="!this.winner && this.players.length === 5" class="pt-3 d-inline-block">
                    {{ $t("spinner.text") }}
                    <!-- <button
                      class="btn-game"
                      @click="$nuxt.$emit('openHistoryPopup')"
                    >
                      {{ $t("spinner.button") }}
                    </button> -->
                  </div>
                  <button
                    class="btn btn-sm font-weight-bold shadow-none border-0"
                    :class="planet.btnClass"
                    type="submit"
                    v-else-if="!userNumber"
                    :disabled="this.players.length === 5"
                    @click="bet(planet)"

                  >
                    <span class="px-3">{{ $t("spinner.enter") }}</span>
                  </button>
                  
                  <div v-else class="pt-3 d-inline-block">
                    <span v-if="this.userNumber && !this.winner" class="mt-1">
                      {{ $t("spinner.waiting") }}
                    </span>
                    <span
                      v-else-if="this.userNumber === this.winner"
                      class="text-success mt-1"
                    >
                      {{ $t("spinner.you_won") }} {{ planet.entry * 4 }} TRX
                    </span>
                    <span v-else class="text-danger mt-1">
                      {{ $t("spinner.sorry") }}
                    </span>
                  </div>
                  <button class="planet-block-title btn"  @click="$nuxt.$emit('openHistoryPopup', true, index)">
                    GAME HISTORY {{planet.title}}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </form>
</template>

<script>
import { mapGetters } from "vuex";
import { PLANETS } from "@/constants/planets.js";

function sleep(time = 100) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, time);
  });
}

export default {
  props: {
    index: {
      type: Number,
      required: true,
    },
  },
  data() {
    return {
      winner: 0,
      planets: PLANETS,
      gameId: null,
      players: [],
    };
  },
  computed: {
    ...mapGetters({
      address: "auth/address",
    }),
    planet() {
      return PLANETS[this.index];
    },
    wheelClass() {
      if (this.winner) {
        return `win-${this.winner}`;
      }
      return this.players.length === 5 ? "active" : null;
    },
    userNumber() {
      return this.players.indexOf(this.address) + 1;
    },
  },
  async mounted() {
    await sleep(1000 * this.index);
    await this.loadGameId();
    await this.loadGame();
  },
  methods: {
    async loadGameId() {
      this.gameId = await this.$contracts
        .drum(this.index)
        .lastGameId()
        .call({
          from: "THHtQS5UG3vSMnp3cSEdpMLVVBBvBVd94F",
        })
        .then((r) => Number(r));
    },
    async bet({ entry }) {
      if (!this.address) this.$nuxt.$emit("openPopup");
      try {
        this.$nuxt.$emit("openWaitingPopup");
        await this.$contracts
          .drum(this.index)
          .bet()
          .send({
            from: this.address,
            callValue: this.$tronWeb().toSun(entry),
          });
        this.$nuxt.$emit("openWaitingPopup");
      } catch (err) {
        this.$nuxt.$emit("openWaitingPopup");
        console.error(err);
      }
    },
    async loadGame() {
      try {
        const game = await this.$contracts
          .drum(this.index)
          .getGameById(this.gameId)
          .call({
            from: "THHtQS5UG3vSMnp3cSEdpMLVVBBvBVd94F",
          });
        this.players = [
          game.player1,
          game.player2,
          game.player3,
          game.player4,
          game.player5,
        ]
          .map(this.$tronWeb().address.fromHex)
          .filter(
            (address) => address !== "T9yD14Nj9j7xAB4dbGeiX9h8unkKHxuWwb"
          );
        this.winner =
          this.players.indexOf(this.$tronWeb().address.fromHex(game.winner)) +
          1;
        if (this.winner) {
          setTimeout(async () => {
            this.winner = 0;
            await this.loadGameId();
            await this.loadGame();
          }, 10000);
        } else {
          setTimeout(() => {
            this.loadGame();
          }, 5000);
        }
      } catch (err) {
        console.error(err);
      }
    },

    dailyProfit(percent, investAmount) {
      return (percent * investAmount) / 100;
    },
  },
};
</script>
<style lang="scss" scoped>
.shadow-danger {
  .planet-block-border-text {
    color: $danger;
    opacity: 0.8;
  }
  path {
    opacity: 0.8;
  }
}
.card {
  &-body {
    @include media-breakpoint-up(lg) {
      height: 310px;
    }
    @include media-breakpoint-up(xl) {
      height: 273px;
    }
  }

  .square {
    &-block {
      margin-top: -25%;
      @include media-breakpoint-up(lg) {
        margin-top: -30px;
        margin-bottom: -30px;
      }
      .user {
        &-avatar {
          border-radius: 50%;
          width: 90%;
          height: 90%;
        }
        &-number {
          position: absolute;
          color: white;
          font-size: 10px;

          &:nth-child(1) {
            top: 14%;
            right: 25%;
            transform: rotate(45deg);
          }
          &:nth-child(2) {
            top: 61%;
            right: 9%;
            transform: rotate(98deg);
          }
          &:nth-child(3) {
            bottom: 5%;
            right: 49%;
            transform: rotate(180deg);
          }
          &:nth-child(4) {
            top: 61%;
            left: 9%;
            transform: rotate(-111deg);
          }
          &:nth-child(5) {
            top: 16%;
            left: 22%;
            transform: rotate(-35deg);
          }
        }
      }
      &.win {
        &-1 {
          & .square-box:not(:first-child) {
            transform: rotate(324deg) !important;
            animation-play-state: paused;
          }
        }
        &-2 {
          & .square-box:not(:first-child) {
            transform: rotate(252deg) !important;
            animation-play-state: paused;
          }
        }
        &-3 {
          & .square-box:not(:first-child) {
            transform: rotate(180deg) !important;
            animation-play-state: paused;
          }
        }
        &-4 {
          & .square-box:not(:first-child) {
            transform: rotate(108deg) !important;
            animation-play-state: paused;
          }
        }
        &-5 {
          & .square-box:not(:first-child) {
            transform: rotate(40deg) !important;
            animation-play-state: paused;
          }
        }
      }
    }
    &-box {
      transition: 1s;
      border-radius: 50%;
    }
  }
}

.planet-block-border:after {
  content: none;
}
.btn-game {
  width: auto;
  @include media-breakpoint-up(sm) {
    margin: auto;
  }
  @include media-breakpoint-up(lg) {
    width: auto;
  }
  border: none;
  font-size: 14px;
  line-height: 14px;
  background: #060718;
  padding: 20px 34px;
  background: -webkit-linear-gradient($warning-gradient);
  -webkit-text-fill-color: transparent;
  -webkit-background-clip: text;
}
</style>
