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
            <div class="col-lg-12 col-md-9 m-auto">
              <button
                class="btn btn-sm btn-warning d-none"
                @click="$nuxt.$emit('openWinPopup', true, 8000)"
                type="button"
              >
                Win
              </button>
              <spinner
                v-for="(planet, index) in PLANETS"
                :key="index"
                :index="index"
                @enter="bet(planet, index)"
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
  methods: {
    ...mapActions({
      login: "auth/login",
      loadPlayer: "auth/loadPlayer",
      loadReferrals: "auth/loadReferrals",
    }),
    async bet({ entry }, index) {
      if (!this.address) {
        this.$nuxt.$emit("openPopup");
        return;
      }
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
