<template>
  <header
    id="header"
    class="fixed-lg-static fixed-top"
    :class="{' bg-dark': isNavbarOpen }"
  >
    <div
      id="navbar"
      class="navbar navbar-expand-lg navbar navbar-expand-lg"
      :class="{ 'bg-dark': isAddressActive }"
    >
      <div class="container flex-nowrap">
        <div class="w-100 w-lg-auto">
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
          </nuxt-link>
        </div>

        <div
          id="collapsibleNavbar"
          class="collapse navbar-collapse justify-content-end text-center"
          :class="{ show: isNavbarOpen }"
          v-click-outside="externalClick"
        >
          <ul class="navbar-nav">
            <!-- <li class="nav-item">
              <nuxt-link
                class="nav-link navbar-text"
                to="/"
                @click.native="handleNavBar"
              >
                {{ $t("home") }}
              </nuxt-link>
            </li> -->
            <li class="nav-item">
              <nuxt-link
                class="nav-link navbar-text text-nowrap"
                to="/wheel"
                @click.native="handleNavBar"
              >
                Wheel of Fortune
              </nuxt-link>
            </li>
            <!-- <li class="nav-item">
              <a
                class="nav-link navbar-text"
                :href="`https://tronscan.io/#/contract/${
                  $contracts.megatron().address
                }/code`"
                target="_blank"
                rel="noopener noreferrer"
                >{{ $t("contract") }}</a
              >
            </li> -->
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
              <div v-for="locale of $i18n.locales" :key="locale.code">
                <button
                  @click="isDropdownActive = !isDropdownActive"
                  id="dropdownMenuButton"
                  class="btn text-primary dropdown-toggle text-uppercase ml-lg-4 py-lg-0 py-3"
                  :class="{ 'dropdown-toggle-open': isDropdownActive }"
                  type="button"
                  v-if="locale.code == $i18n.locale"
                >
                  {{ locale.name }}
                </button>
              </div>

              <div
                v-click-outside="langDropdownOutside"
                class="dropdown-menu shadow dropdown-language pb-3 pl-3 pr-2"
                :class="{ show: isDropdownActive }"
              >
                <div class="dropdown-language-content">
                  <nuxt-link
                    v-for="locale of $i18n.locales"
                    :key="locale.code"
                    class="dropdown-item dropdown-language-item pl-0 mb-0"
                    :to="switchLocalePath(locale.code)"
                    @click.native="handleNavBar"
                  >
                    {{ locale.name }}
                  </nuxt-link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="w-100 text-center d-lg-none d-block">
          <app-dropdown :isMobile="true" v-if="address" />
        </div>

        <div class="w-100 text-right d-lg-none d-block">
          <button
            class="navbar-toggler"
            :class="{ 'navbar-toggler-active': isNavbarOpen }"
            type="button"
            @click="handleNavBar"
          >
            <span class="navbar-toggler-icon"></span>
            <span class="navbar-toggler-icon"></span>
            <span class="navbar-toggler-icon"></span>
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import vClickOutside from "v-click-outside";

export default {
  directives: {
    clickOutside: vClickOutside.directive,
  },
  data() {
    return {
      isDropdownActive: false,
      isNavbarOpen: false,
      isModalOpen: false,
      isAddressActive: false,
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
      this.isDropdownActive = false;

      if (e.target.hash) {
        let element = document.getElementById("faq");
        if (element) {
          element.scrollIntoView(true);
        }
      } else if (e.target.classList.contains("nav-link")) {
        document.getElementById("__nuxt").scrollTop = 0;
      }
      if (this.isNavbarOpen && e.target.classList.contains("navbar-toggler")) {
        document.getElementById("__nuxt").style.overflow = "hidden";
        // document.getElementById("__nuxt").style.touchAction = "none";
      } else {
        document.getElementById("__nuxt").style.overflow = "auto";
        // document.getElementById("__nuxt").style.touchAction = "auto";
      }
    },
    externalClick(e) {
      let classList = e.target.classList;
      if (
        !classList.contains("navbar-toggler-icon") &&
        !classList.contains("navbar-toggler")
      ) {
        this.isNavbarOpen = false;
        document.getElementById("__nuxt").style.overflow = "auto";
        // document.getElementById("__nuxt").style.touchAction = "auto";
      }
    },
    langDropdownOutside(e) {
      if (!e.target.classList.contains("dropdown-toggle")) {
        this.isDropdownActive = false;
      }
    },
  },

  mounted() {
    document.getElementById("__nuxt").addEventListener("scroll", function (e) {
      let navbar = document.getElementById("navbar");
      if (e.target.scrollTop > 0) {
        navbar.classList.add("py-3");
        navbar.classList.add("bg-dark");
        navbar.classList.add("shadow-primary");
      } else {
        navbar.classList.remove("py-3");
        navbar.classList.remove("bg-dark");
        navbar.classList.remove("shadow-primary");
      }
    });
  },
};
</script>
<style lang="scss" scoped>
.dropdown-toggle {
  @include media-breakpoint-up(lg) {
    width: 39px;
    overflow: hidden;
  }
  &:after {
    @include media-breakpoint-up(lg) {
      position: absolute;
      left: 60px;
      top: 8px;
    }
  }
}
</style>
