<template>
  <div id="app">
    <app-navbar />
    <nuxt v-if="loaded && isMigrated" />
    <div class="text-center" style="height: 100vh" v-else-if="!loaded">
      <h1>Loading...</h1>
    </div>
    <div class="text-center" style="height: 100vh" v-else>
      <h1>Megatron is back<br />🚀🚀</h1>
      <p>Please upgrade your account to continue earning</p>
      <button
        class="btn btn-danger-second btn-sm text-uppercase No shadow"
        @click="upgrade"
        :disabled="upgrading"
      >
        Upgrade
      </button>
    </div>
    <app-footer />

    <unlock-wallet v-model="isPopupOpen" :open="openPopup" />

    <waiting-popup v-model="isWaiting" :open="openWaitingPopup" />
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
      isDropdownActive: false,
      isPopupOpen: false,
      isWaiting: false,
      loaded: true,
      isMigrated: true,
      upgrading: false,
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
          // const {
          //   totalInvested,
          // } = await this.$contracts.megatronOld().investors(this.address).call({
          //   from: this.address,
          // });
          // if (totalInvested.toNumber() == 0) {
          //   this.loaded = true;
          //   this.isMigrated = true;
          // } else {
          //   const isMigrated = await this.$contracts
          //     .megatron()
          //     .isMigrated(this.address)
          //     .call({
          //       from: this.address,
          //     });
          //   this.loaded = true;
          //   this.isMigrated = isMigrated;
          // }
        } catch (err) {
          console.error(err);
        }
      }, 3000);
    }
  },

  created() {
    this.$nuxt.$on("openPopup", () => {
      this.isPopupOpen = !this.isPopupOpen;
    });
    this.$nuxt.$on("openWaitingPopup", () => {
      this.isWaiting = !this.isWaiting;
    });
  },
  beforeDestroy() {
    if (this.interval) {
      clearInterval(this.interval);
    }
    this.$nuxt.$off("openPopup");
    this.$nuxt.$off("openWaitingPopup");
  },

  methods: {
    ...mapActions({
      login: "auth/login",
    }),
    openPopup() {
      this.isPopupOpen = true;
    },
    openWaitingPopup() {
      this.isWaiting = true;
    },
    async upgrade() {
      this.upgrading = true;
      await this.$contracts.megatron().migrate(this.address).send({
        from: this.address,
        feeLimit: 4e8,
      });
      setTimeout(() => {
        window.location.reload();
      }, 3000);
    },
  },
};
</script>
