<template>
  <div>
    <form
      v-inview:animate="'animate__fadeInUp'"
      v-for="(planet, index) of planets"
      :key="index"
      class="col-sm-10 mx-auto"
      @submit.prevent="bet(index)"
    >
      <div class="card" :class="planet.shadow">
        <div class="card-body">
          <div class="row">
            <div class="col-lg-5 text-center mx-auto px-lg-4">
              <div class="square-block">
                <div class="square-box"></div>
                <div class="square-box">
                  <div class="polygon">
                    <p class="mb-0 user-address">
                      <small>jkgh..jf9</small>
                    </p>
                    <div class="user-avatar-content square-block">
                      <img
                        src="~/assets/images/mars.png"
                        class="user-avatar square-img"
                      />
                    </div>
                  </div>
                  <div class="polygon">
                    <p class="mb-0 user-address">
                      <small>jkgh..jf9</small>
                    </p>
                    <div class="user-avatar-content square-block">
                      <img
                        src="~/assets/images/mars.png"
                        class="user-avatar square-img"
                      />
                    </div>
                  </div>
                  <div class="polygon">
                    <p class="mb-0 user-address">
                      <small>jkgh..jf9</small>
                    </p>
                    <div class="user-avatar-content square-block">
                      <img
                        src="~/assets/images/mars.png"
                        class="user-avatar square-img"
                      />
                    </div>
                  </div>
                  <div class="polygon">
                    <p class="mb-0 user-address">
                      <small>jkgh..jf9</small>
                    </p>
                    <div class="user-avatar-content square-block">
                      <img
                        src="~/assets/images/mars.png"
                        class="user-avatar square-img"
                      />
                    </div>
                  </div>
                  <div class="polygon">
                    <p class="mb-0 user-address">
                      <small>jkgh..jf9</small>
                    </p>
                    <div class="user-avatar-content square-block">
                      <img
                        src="~/assets/images/mars.png"
                        class="user-avatar square-img"
                      />
                    </div>
                  </div>
                </div>
                <div class="square-box"></div>
              </div>
            </div>
            <div class="col-lg-7 pr-lg-5">
              <div class="planet-block-border">
                <h5 class="planet-block-title">{{ planet.title }} wheel</h5>
                <div class="planet-block-group justify-content-between">
                  <div class="mr-sm-5">
                    <p>{{ $t("planets.profit") }}*</p>
                    <p class="planet-block-border-text font-weight-bold">
                      {{ planet.roi }} % / {{ $t("planets.day") }}
                    </p>
                  </div>
                  <div class="mr-sm-5">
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
                  <div class="">
                    <p>{{ $t("planets.total") }}</p>
                    <p class="planet-block-border-text font-weight-bold">
                      {{ planet.roi * 150 }} %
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
                      Enter
                    </button>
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
import { PLANETS } from "@/constants/planets.js";
import player from "@/mixins/player";

export default {
  data() {
    return {
      planets: PLANETS,
      entry: 1,
    };
  },
  mixins: [player],
  methods: {
    async bet(index) {
      console.log(index);
      if (!this.address) this.$nuxt.$emit("openPopup");
      try {
        // this.$nuxt.$emit("openWaitingPopup");
        await this.$contracts
          .drum()
          .bet()
          .send({
            from: this.address,
            callValue: Number(this.$tronWeb().toSun(this.entry)),
          });
      } catch (err) {
        // this.$nuxt.$emit("openWaitingPopup");
        console.error(err);
      }
    },

    async games() {
      try {
        let count = await this.$contracts.drum().count().call();
        count = Number(count);
        console.log("games -> count", count);

        const players = await this.$contracts
          .drum()
          .getPlayersByGame(count)
          .call();

        console.log("games -> players", players);
      } catch (err) {
        console.error(err);
      }
    },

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

  async mounted() {
    await setInterval(() => {
      this.games();
    }, 3000);
  },
};
</script>
<style lang="scss" scoped>
.card {
  .square {
    &-block {
      margin-top: -30px;
      margin-bottom: -30px;
      &.user-avatar-content {
        width: 22px;
        margin: 0;
        margin-left: auto;
        margin-top: -10px;
      }
      .user-avatar {
        width: 80%;
        height: 80%;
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
