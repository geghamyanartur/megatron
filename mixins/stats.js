import { mapGetters, mapActions } from "vuex";

export default {
  computed: {
    ...mapGetters({
      stats: "stats/data",
      topSponsors: "stats/topSponsors",
      topInvestors: "stats/topInvestors",
    }),
  },

  methods: {
    ...mapActions({
      loadStats: "stats/load",
      loadLeaderboard: "stats/loadLeaderboard",
    }),
  },

  data() {
    return {
      updateInterval: null,
    };
  },

  async mounted() {
    await this.loadStats();
    await this.loadLeaderboard();
    this.updateInterval = setInterval(() => {
      if (this.address) {
        this.loadStats(this.address);
        this.loadLeaderboard(this.address);
      }
    }, 5000);
  },

  destroyed() {
    clearInterval(this.updateInterval);
  },
};
