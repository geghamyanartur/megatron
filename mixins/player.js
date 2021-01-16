import { mapGetters, mapActions } from "vuex";

export default {
  computed: {
    ...mapGetters({
      address: "auth/address",
      player: "auth/player",
    }),
  },
  async mounted() {
      await this.login();
    if (this.address) {
      this.loadPlayer(this.address);
    }
  },
  methods: {
    ...mapActions({
      login: "auth/login",
      loadPlayer: "auth/loadPlayer",
    }),
  },
  watch: {
    address(to) {
      if (to) {
        this.loadPlayer(to);
      }
    },
  },
}