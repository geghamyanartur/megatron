<template>
  <header id="header" class="fixed-lg-static fixed-top">
    <div class="navbar navbar-expand-lg">
      <div class="container mb-3">
        <nuxt-link
          class="navbar-brand animate__animated animate__fadeInLeft"
          to="/"
        >
          <img
            class="w-100 d-none d-lg-block"
            src="~/assets/images/icon/logo-text.svg"
          />
          <img
            class="w-100 d-block d-lg-none"
            src="~/assets/images/icon/logo.svg"
          />
          <!-- <p class="navbar-brand-text">
            <span class="mega-text">mega</span>
            tron
          </p> -->
        </nuxt-link>

        <div
          id="collapsibleNavbar"
          class="collapse navbar-collapse justify-content-end text-center"
          :class="{ show: isNavbarOpen }"
          v-click-outside="externalClick"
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
            <button
              v-if="!address"
              class="btn btn-danger-second btn-unlock-wallet rounded font-weight-bold mt-lg-0 mt-2 text-nowrap"
              type="button"
              @click="$nuxt.$emit('openPopup')"
            >
              {{ $t("unlock_wallet") }}
            </button>
            <app-dropdown v-else class="d-none d-lg-block" />
          </div>

          <div
            class="order-lg-2 order-1 animate__animated animate__fadeInRight"
          >
            <div class="dropdown">
              <button
                id="dropdownMenuButton"
                v-click-outside="submit"
                class="btn text-primary dropdown-toggle text-uppercase ml-lg-4"
                type="button"
                @click="isDropdownActive = !isDropdownActive"
              >
                {{ $i18n.locale }}
              </button>

              <div
                class="dropdown-menu dropdown-language pb-3 pl-3 pr-2"
                :class="{ show: isDropdownActive }"
              >
                <div class="dropdown-language-content">
                  <nuxt-link
                    v-for="locale of $i18n.locales"
                    :key="locale.code"
                    class="dropdown-item dropdown-language-item"
                    :to="switchLocalePath(locale.code)"
                    @click.native="langDropdown"
                  >
                    {{ locale.name }}
                  </nuxt-link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <app-dropdown
          v-if="address"
          class="d-lg-none mr-4"
          @click="handleNavBar"
          :class="{ 'd-none': isAddresActive }"
        />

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
import AppDropdown from "~/components/AppDropdown";
import vClickOutside from "v-click-outside";

export default {
  directives: {
    clickOutside: vClickOutside.directive,
  },
  data() {
    return {
      menuItems: [],
      isAddresActive: false,
      isDropdownActive: false,
      isNavbarOpen: false,
      isModalOpen: false,
    };
  },
  components: {
    AppDropdown,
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
      } else {
        document.getElementById("__nuxt").style.overflow = "auto";
        document.getElementById("__nuxt").style.touchAction = "auto";
      }
    },
    externalClick() {
      this.isNavbarOpen = false;
    },
    submit() {
      this.isDropdownActive = false;
    },
  },
};
</script>
