<template>
  <div
    class="dropdown-address-content"
    v-click-outside="externalClick"
    id="test"
  >
    <button
      class="text-gradient-warning-border mb-0 shadow-none btn p-0 border-0"
      @click="isAddresActive = !isAddresActive"
    >
      <small>
        {{ address.slice(0, 6) }}....{{ address.slice(-4, address.length) }}
      </small>
    </button>

    <div
      class="dropdown-menu shadow dropdown-address"
      id="kk"
      :class="{ show: isAddresActive }"
      @click="submit"
    >
      <div class="dropdown-address-item mb-3">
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
      <div class="dropdown-address-item">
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
    };
  },
  computed: {
    ...mapGetters({
      address: "auth/address",
    }),
  },
  methods: {
    externalClick() {
      document.getElementById("test").style.display = "none";
      this.isAddresActive = false;
      // this.isDropdownActive= false;
    },
    ...mapActions({
      login: "auth/login",
    }),

    handleNavBar() {
      this.isAddresActive = false;
      this.isDropdownActive = false;
    },
    submit() {
      this.isNavbarOpen = false;
    },
  },
};
</script>
