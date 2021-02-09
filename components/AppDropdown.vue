<template>
  <div class="dropdown-address-content" v-click-outside="handle">
    <button
      class="text-gradient-warning-border mb-0 shadow-none btn p-0 border-0"
      @click="toggleDropdown"
    >
      <small>
        {{ address.slice(0, 6) }}....{{ address.slice(-4, address.length) }}
      </small>
    </button>
    <transition name="fade">
      <div
        v-if="isDropdownActive"
        class="dropdown-menu shadow dropdown-address show overflow-hidden p-0 border-0"
      >
        <div class="dropdown-address-item mr-lg-0 mr-auto ml-auto mb-3">
          <img
            src="~/assets/images/icon/layout-module.svg"
            class="dropdown-address-icon mr-3"
          />
          <nuxt-link
            to="/dashboard"
            class="text-gradient-secondary pb-1"
            @click.native="handle"
          >
            {{ $t("appDropdown.dashboard") }}
          </nuxt-link>
        </div>
        <div class="dropdown-address-item mr-lg-0 mr-auto ml-auto">
          <img
            src="~/assets/images/icon/messenger.svg"
            class="dropdown-address-icon mr-3"
          />
          <nuxt-link
            to="/partners"
            class="text-gradient-secondary pb-1"
            @click.native="handle"
          >
            {{ $t("appDropdown.partner_stats") }}
          </nuxt-link>
        </div>
        <div class="dropdown-address-wallet pt-4 mt-4 pt-lg-0 text-center">
          <p class="font-weight-bold">{{ $t("appDropdown.balance") }}</p>
          <div class="d-flex justify-content-center">
            <p class="text-gradient-warning pr-3">
              12,983,290 <br />
              MTR
            </p>
            <p class="pl-3 border-left">
              1,199,289 <br />
              TRX
            </p>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>
<script>
import { mapGetters, mapActions } from "vuex";
export default {
  props: ["isMobile"],

  data() {
    return {
      isDropdownActive: false,
    };
  },
  computed: {
    ...mapGetters({
      address: "auth/address",
    }),
  },

  methods: {
    ...mapActions({
      login: "auth/login",
    }),
    handle() {
      this.isDropdownActive = false;
    },
    toggleDropdown() {
      if (this.$props.isMobile) {
        this.$parent.isAddressActive = !this.$parent.isAddressActive;
      }
      this.isDropdownActive = !this.isDropdownActive;
    },
  },
};
</script>
<style lang="scss" scoped>
.fade-enter-active,
.fade-leave-active {
  transition: 0.4s;

  @include media-breakpoint-up(lg) {
    transition: inherit;
  }
}
.fade-enter,
.fade-leave-to {
  max-height: 0;
}
</style>
