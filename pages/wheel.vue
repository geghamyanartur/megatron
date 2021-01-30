<template>
  <section>
    <div class="container">
      <div class="text-center">
        <h1 class="top-block-title animate__animated animate__fadeInUp">
          Spin Up and Gain Rewards
        </h1>
        <p class="top-block-text animate__animated animate__fadeInUp">
          Try your Wheel of Fortune NOW!
        </p>
      </div>
      <section class="planet-block">
        <div class="container">
          <div class="row">
            <div class="col-12">
              <spinner
                v-for="(planet, index) in PLANETS"
                :key="index"
                :index="index"
                @enter="bet(planet)"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  </section>
</template>

<script>
import player from "@/mixins/player";
import { PLANETS } from "@/constants/planets.js";

export default {
  data() {
    return {
      PLANETS,
    };
  },
  mixins: [player],
  methods: {
    async bet({ entry }) {
      if (!this.address) this.$nuxt.$emit("openPopup");
      try {
        this.$nuxt.$emit("openWaitingPopup");
        await this.$contracts
          .drum()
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
  },
};
</script>
