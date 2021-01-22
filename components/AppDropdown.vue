<template>
  <div class="dropdown-address-content">
    <button
      class="text-gradient-warning-border mb-0 shadow-none btn p-0 border-0"
      @click="(isAddresActive = !isAddresActive), (isDropdownActive = false)"
    >
      <small>
        {{ address.slice(0, 6) }}....{{ address.slice(-4, address.length) }}
      </small>
    </button>
    <transition name="fade">  
       
      <div
        v-if="isAddresActive"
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
            @click.native="handleNavBar"
          >
            Dashboard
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
            @click.native="handleNavBar"
          >
            Partner Stats
          </nuxt-link>
        </div>
      </div>
    </transition>
  </div>
</template>
<script>
import { mapGetters, mapActions } from "vuex";

export default {
  data() {
    return {
      menuItems: [],
      isAddresActive: false,
      isDropdownActive: false,
      isNavbarOpen: false,
      isModalOpen: false,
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
    handleUnlock() {
      this.$nuxt.$emit("openUnlockPopup");
    },
    handleNavBar(e) {
      this.isNavbarOpen = !this.isNavbarOpen;
      this.isAddresActive = false;
      this.isDropdownActive = false;

      if (e.target.hash) {
        let element = document.getElementById("faq");
        if (element) {
          element.scrollIntoView(true);
        }
      }
      if (this.isNavbarOpen && e.target.classList.contains("navbar-toggler")) {
        document.getElementById("__nuxt").style.overflow = "hidden";
        document.getElementById("__nuxt").style.touchAction = "none";
      } else {
        document.getElementById("__nuxt").style.overflow = "auto";
        document.getElementById("__nuxt").style.touchAction = "auto";
      }
    },
  },
};
</script>
<style lang="scss" scoped>
.fade-enter-active,
.fade-leave-active{
  transition: 0.4s;
}
.fade-enter,
.fade-leave-to{
  max-height: 0;
}
</style>