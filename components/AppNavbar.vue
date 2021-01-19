<template>
  <header id="header">
    <div class="navbar navbar-expand-lg">
      <div class="container mb-3">
        <nuxt-link
          class="navbar-brand animate__animated animate__fadeInLeft"
          to="/"
        >
          <img class="w-100" src="~/assets/images/icon/logo-text.svg" />
          <!-- <p class="navbar-brand-text">
            <span class="mega-text">mega</span>
            tron
          </p> -->
        </nuxt-link>

        <div
          id="collapsibleNavbar"
          class="collapse navbar-collapse justify-content-end text-center"
          :class="{ show: isNavbarOpen }"
        >
          <ul class="navbar-nav">
            <li class="nav-item">
              <nuxt-link
                class="nav-link navbar-text"
                to="/"
                @click.native="handleNavBar"
              >
                {{ $t("home") }}
              </nuxt-link>
            </li>
            <li class="nav-item">
              <nuxt-link
                class="nav-link navbar-text"
                :to="{ path: '/', hash: 'faq' }"
                @click.native="handleNavBar"
              >
                {{ $t("faq") }}
              </nuxt-link>
            </li>
            <li class="nav-item">
              <a
                class="nav-link navbar-text"
                :href="`https://tronscan.io/#/contract/${
                  $contracts.megatron().address
                }/code`"
                target="_blank"
                rel="noopener noreferrer"
                >{{ $t("contract") }}</a
              >
            </li>
          </ul>
          <div
            class="animate__animated animate__fadeInRight btn-unlock-link order-2 order-lg-1"
          >
            <div v-if="address" class="dropdown">

              <button              
                class="text-gradient-warning-border mb-0 btn p-0 border-0"
                @click="isAddresActive = !isAddresActive, isDropdownActive = false"
              >
                <small>
                  {{ address.slice(0, 6) }}....{{
                    address.slice(-4, address.length)
                  }}
                </small>
              </button>


              <div
                class="dropdown-menu shadow dropdown-address"
                :class="{ show: isAddresActive }"
              >
                <div class="mb-3">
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
                <div class="mb-3">
                  <img
                    src="~/assets/images/icon/messenger.svg"
                    class="dropdown-address-icon mr-3"
                  />
                  <nuxt-link
                    to="/partners" 
                    class="text-gradient-secondary pb-1"
                    @click.native="handleNavBar"
                  >
                    Partner Statistics
                  </nuxt-link>
                </div>
                <div>
                  <img
                    src="~/assets/images/icon/ticket.svg"
                    class="dropdown-address-icon mr-3"
                  />
                  <nuxt-link
                    to="/withdrawals" 
                    class="text-gradient-secondary pb-1"
                    @click.native="handleNavBar"
                  >
                    Withdraw
                  </nuxt-link>
                </div>
              </div>
            </div>

            <button
              v-else
              class="btn btn-danger-second btn-unlock-wallet rounded font-weight-bold mt-lg-0 mt-2 text-nowrap"
              type="button"
              @click="$nuxt.$emit('openPopup')"
            >
              {{ $t("unlock_wallet") }}
            </button>
          </div>

          <div
            class="order-lg-2 order-1 animate__animated animate__fadeInRight"
          >
            <div class="dropdown">
              <button
                id="dropdownMenuButton"
                class="btn text-primary dropdown-toggle text-uppercase ml-lg-4"
                type="button"
                @click="isDropdownActive = !isDropdownActive, isAddresActive = false"
              >
                {{ $i18n.locale }}
              </button>
              <div
                class="dropdown-menu shadow-primary"
                :class="{ show: isDropdownActive }"
                aria-labelledby="dropdownMenuButton"
              >
                <nuxt-link
                  v-for="locale of $i18n.locales"
                  :key="locale.code"
                  class="dropdown-item"
                  :to="switchLocalePath(locale.code)"
                  @click.native="langDropdown"
                >
                  {{ locale.name }}
                </nuxt-link>
              </div>
            </div>
          </div>
        </div>
        <button
          class="navbar-toggler"
          :class="{ 'navbar-toggler-active': isNavbarOpen }"
          type="button"
          data-toggle="collapse"
          data-target="#collapsibleNavbar"
          @click="handleNavBar"
        >
          <span class="navbar-toggler-icon"></span>
          <span class="navbar-toggler-icon"></span>
          <span class="navbar-toggler-icon"></span>
        </button>
      </div>
    </div>
  </header>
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
    langDropdown() {
      this.isAddresActive = false;
      this.isDropdownActive = false;
      this.isNavbarOpen = false;
      document.getElementById("__nuxt").style.overflow = "auto";
    },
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
        setTimeout(() => {
          document.getElementById('header').classList.add('fixed-top')
        }, 500);

      } else {
        document.getElementById('header').classList.remove('fixed-top')
        document.getElementById("__nuxt").style.overflow = "auto";
        document.getElementById("__nuxt").style.touchAction = "auto";
      }
    },
  
  },
};
</script>
