<template>
  <form
    v-inview:animate="'animate__fadeInUp'"
    @submit.prevent="$emit('enter')"
  >
    <div class="card" :class="planet.shadow">
      <div class="card-body">
        <div class="row justify-content-end">
          <div class="col-lg-4 col-md-7 col-sm-9 col-10 text-center mx-auto px-lg-4">
            <div class="square-block">
              <div class="square-box"></div>
              <div class="square-box" :class="{'active': index==0 }">
                <div class="polygon" v-for="n in 5" :key="n">
                  <p class="mb-2 user-address" v-if="players[n - 1]">
                    <small
                      >{{ players[n - 1].slice(0, 5) }}...{{
                        players[n - 1].slice(-5)
                      }}</small
                    >
                  </p>
                  <div class="user-avatar-content square-block">
                    <img
                      v-if="players[n - 1]"
                      :src="$identicon(players[n - 1])"
                      class="user-avatar square-img"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-lg-7 pr-lg-5">
            <div class="planet-block-border">
              <h5 class="planet-block-title">{{ planet.title }} wheel</h5>
              <div class="planet-block-group justify-content-between">
                <div class="mr-sm-5">
                  <img
                    class="planet-block-icon"
                    src="~/assets/images/icon/entery.svg"
                  />
                  <p class="mb-0">Entery</p>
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
                <div class="mr-sm-5">
                  <img
                    class="planet-block-icon"
                    src="~/assets/images/icon/prize.svg"
                  />
                  <p class="mb-0">Prize pool</p>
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
                  <img
                    class="planet-block-icon"
                    src="~/assets/images/icon/second-user.svg"
                  />
                  <p class="mb-0">Users</p>
                  <p class="planet-block-border-text">
                    <span class="font-weight-bold">{{ players.length }}</span
                    >/5
                  </p>
                </div>
              </div>

              <div class="input-group mb-3">
                <div class="input-group-button order-lg-2 order-3">
                  <button
                    class="btn btn-sm font-weight-bold shadow-none border-0"
                    :class="planet.btnClass"
                    type="submit"
                  >
                    <span class="px-3">Enter</span>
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

export default {
  props: {
    index: {
      type: Number,
      required: true,
    },
  },
  data() {
    return {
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
  },
  async mounted() {
    this.loadGame();
    this.gameId = await this.$contracts
      .drum()
      .count()
      .call({
        from: "THHtQS5UG3vSMnp3cSEdpMLVVBBvBVd94F",
      })
      .then((r) => Number(r));
    setInterval(() => {
      this.loadGame();
    }, 5000);
  },
  methods: {
    async loadGame() {
      try {
        this.players = await this.$contracts
          .drum()
          .getPlayersByGame(this.gameId)
          .call({
            from: "THHtQS5UG3vSMnp3cSEdpMLVVBBvBVd94F",
          })
          .then((r) =>
            [r.player1, r.player2, r.player3, r.player4, r.player5].filter(
              (address) =>
                this.$tronWeb().address.fromHex(address) !==
                "T9yD14Nj9j7xAB4dbGeiX9h8unkKHxuWwb"
            )
          );
        if (this.players.length === 5) {
          setTimeout(() => {
            this.gameId++;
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
.card {
  .square {
    &-block {
      margin-top: -30%;
      @include media-breakpoint-up(lg) {
        margin-top: -30px;
        margin-bottom: -30px;
      }
      .user-avatar {
        border-radius: 50%;
        width: 90%;
        height: 90%;
      }
    }
    &-box {
      border-radius: 50%;
    }
  }
}

.planet-block-border:after {
  content: none;
}
</style>
