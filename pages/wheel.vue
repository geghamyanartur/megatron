<template>
  <section>
    <div class="container">
      <div class="text-center">
        <h1 class="top-block-title animate__animated animate__fadeInUp">
          {{ $t("wheel.title") }}
        </h1>
        <p class="top-block-text animate__animated animate__fadeInUp">
          {{ $t("wheel.text") }}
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
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  </section>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import { PLANETS } from "@/constants/planets.js";

export default {
  data() {
    return {
      PLANETS,
    };
  },
  computed: {
    ...mapGetters({
      address: "auth/address",
    }),
  },
  async mounted() {
    await this.login();
    if (this.address) {
      await this.loadPlayer(this.address);
    }
  },
  created() {
    this.$nuxt.$on('bet', (item, index) => {
      this.bet(item, index);
    })
  },
  methods: {
    ...mapActions({
      login: "auth/login",
      loadPlayer: "auth/loadPlayer",
      loadReferrals: "auth/loadReferrals",
    }),
    async bet({ entry }, index) {
      if (!this.address) this.$nuxt.$emit("openPopup");
      try {
        this.$nuxt.$emit("openWaitingPopup");
        await this.$contracts
          .drum(index)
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
  watch: {
    address(to) {
      if (to) {
        this.loadPlayer(to);
      }
    },
  },
};
</script>
