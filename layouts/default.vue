<template>
  <div id="app">
    <app-navbar />
    <nuxt />
    <div
      v-if="player.needsMigration"
      class="text-center"
      style="
        height: 100vh;
        position: fixed;
        top: 0;
        left: 0;
        background: #000217;
        width: 100%;
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
      "
    >
      <div style="max-width: 400px">
        <h1>{{ $t("upgrade.title") }}<br />🚀🚀</h1>
        <p>{{ $t("upgrade.text") }}</p>
        <button
          class="btn btn-danger-second btn-sm text-uppercase No shadow"
          @click="upgrade"
          :disabled="upgrading"
        >
          {{ $t("upgrade.button") }}
        </button>
      </div>
    </div>
    <app-footer />

    <unlock-wallet v-model="isPopupOpen" :open="openPopup" />

    <waiting-popup v-model="isWaiting" :open="openWaitingPopup" />

    <wheel-popup v-model="isWheel" :open="openWheelPopup" />

    <history-popup
      v-model="isOpenHistoryPopup"
      :index="indexOfHistoryPopup"
      :open="openHistoryPopup"
    />

    <win-popup
      v-model="isWinOpened"
      :prize="prizeOfWinPopup"
      :open="openWinPopup"
    />

    <alert-message
      v-model="isAlertDisplayed"
      :open="displayAlert"
    />

  </div>
</template>

<script>
import player from "@/mixins/player";
import { mapGetters } from "vuex";

export default {
  data() {
    return {
      interval: null,
      isDropdownActive: false,
      isPopupOpen: false,
      isWaiting: false,
      isWheel: false,
      upgrading: false,

      isOpenHistoryPopup: false,
      indexOfHistoryPopup: null,

      isWinOpened: false,
      prizeOfWinPopup: null,

      isAlertDisplayed: false,
    };
  },
  mixins: [player],
  computed: {
    ...mapGetters({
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
    this.$nuxt.$on("openPopup", () => {
      this.isPopupOpen = !this.isPopupOpen;
    });
    this.$nuxt.$on("openWaitingPopup", () => {
      this.isWaiting = !this.isWaiting;
    });
    this.$nuxt.$on("openWheelPopup", () => {
      this.isWheel = !this.isWheel;
    });
    this.$nuxt.$on('openHistoryPopup', (isOpened, index) => {
      this.indexOfHistoryPopup = index;
      this.isOpenHistoryPopup = isOpened;
    })
    this.$nuxt.$on('openWinPopup', (isOpened, prize) => {
      this.prizeOfWinPopup = prize;
      this.isWinOpened = isOpened;
    })
    this.$nuxt.$on('displayAlert', () => {
      this.isAlertDisplayed = !this.isAlertDisplayed ;
    })
  },

  beforeDestroy() {
    if (this.interval) {
      clearInterval(this.interval);
    }
    this.$nuxt.$off("openPopup");
    this.$nuxt.$off("openWaitingPopup");
    this.$nuxt.$off("openWheelPopup");
    this.$nuxt.$off("openHistoryPopup");
    this.$nuxt.$off("openWinPopup");
    this.$nuxt.$off("displayAlert");
  },

  methods: {
    openPopup() {
      this.isPopupOpen = true;
    },
    openWaitingPopup() {
      this.isWaiting = true;
    },
    openWheelPopup() {
      this.isWheel = true;
    },
    openHistoryPopup() {
      this.isOpenHistoryPopup = true;
    },
    openWinPopup() {
      this.isWinOpened = true;
    },
    displayAlert() {
      this.isAlertDisplayed = true;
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
