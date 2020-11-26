<template>
  <div
    class="container justify-content-center align-content-center pt-5 text-center"
  >
    <h1 class="text-center my-5">
      The First Ever 100% Decentralized <br />
      International Crowdfunding & Crowdsharing Platform
    </h1>
    <h2 class="text-center mb-5">Is Coming Soon!</h2>
    <countdown :initial-time="initial" show-days />
    <p class="text-center mt-3">Till Launch</p>
    <a
      href="/CyberTron_Guide.pdf"
      target="_blank"
      class="btn btn-lg btn-outline-secondary mt-4 mx-auto d-inline-block"
    >
      Cybertron Presentation
    </a>
  </div>
</template>
<script>
import { mapGetters, mapActions } from 'vuex';
import Countdown from '~/components/Countdown';

export default {
  layout: 'blank',
  components: {
    Countdown,
  },
  data() {
    return {
      amount: 2000,
    };
  },
  computed: {
    ...mapGetters({
      address: 'auth/address',
      player: 'auth/player',
      stats: 'stats/data',
    }),
    initial() {
      const launchDate = new Date('2020-08-15T10:00:00+04:00');
      return Math.floor((launchDate.getTime() - Date.now()) / 1000);
    },
  },
  methods: {
    ...mapActions({
      login: 'auth/login',
      loadPlayer: 'auth/loadPlayer',
      loadStats: 'stats/load',
    }),
  },
};
</script>
<style lang="scss" scoped>
.container {
  min-height: 100vh;
}

h1 {
  font-size: 24px;
  line-height: 36px;

  @include media-breakpoint-up(md) {
    font-size: 28px;
    line-height: 42px;
  }
}
</style>
