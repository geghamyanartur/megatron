<template>
  <div id="app" :class="{ 'overflow-hidden': isNavbarOpen }">
    <app-navbar :toggle="toggleDropdown" />
    <nuxt />
    <app-footer />

    <unlock-wallet v-model="isPopupOpen" :open="openPopup" />
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import AppNavbar from "~/components/AppNavbar";
import AppFooter from "~/components/AppFooter";
import UnlockWallet from "~/components/UnlockWallet";

export default {
  components: {
    AppNavbar,
    AppFooter,
    UnlockWallet,
  },

  data() {
    return {
      interval: null,
      isNavbarOpen: false,
      isDropdownActive: false,
      isPopupOpen: false,
    };
  },

  computed: {
    ...mapGetters({
      address: "auth/address",
      isConnected: "auth/isConnected",
    }),
  },

  mounted() {
    if (!this.interval) {
      this.interval = setInterval(async () => {
        if (this.address) {
          clearInterval(this.interval);
          return;
        }
        try {
          if (!window.tronWeb) {
            throw new Error("No tronweb!");
          }
          if (!window.tronWeb.ready) {
            throw new Error("No tronweb!");
          }
          this.$tronWeb().setFullNode(
            window.tronWeb.fullNode.host || window.tronWeb.fullNode
          );
          this.$tronWeb().setEventServer(
            window.tronWeb.eventServer.host || window.tronWeb.eventServer
          );
          this.$tronWeb().setSolidityNode(
            window.tronWeb.solidityNode.host || window.tronWeb.solidityNode
          );
          clearInterval(this.interval);
          await this.login();
        } catch (err) {
          console.error(err);
        }
      }, 3000);
    }
  },

  created() {
    this.$nuxt.$on("toggleDropdown", () => {
      this.isDropdownActive = !this.isDropdownActive;
    });
    this.$nuxt.$on("openPopup", () => {
      this.isPopupOpen = !this.isPopupOpen;
    });
  },
  beforeDestroy() {
    if (this.interval) {
      clearInterval(this.interval);
    }
    this.$nuxt.$off("openPopup");
  },

  methods: {
    ...mapActions({
      login: "auth/login",
    }),
    toggleDropdown() {
      this.isDropdownActive = !this.isDropdownActive;
    },
    openPopup() {
      this.isPopupOpen = true;
    },
  },
};
</script>
