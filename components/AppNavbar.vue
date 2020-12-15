<template>
  <header>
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
              <a class="nav-link navbar-text" href="#">{{ $t("home") }}</a>
            </li>
            <li class="nav-item">
              <a class="nav-link navbar-text" href="#">{{ $t("about") }}</a>
            </li>
            <li class="nav-item">
              <a class="nav-link navbar-text" href="#">{{ $t("contract") }}</a>
            </li>
          </ul>
          <div
            class="animate__animated animate__fadeInRight btn-unlock-link order-2 order-lg-1"
          >
            <nuxt-link
              v-if="address"
              to="/dashboard"
              class="text-gradient-warning-border mb-0"
            >
              <small>
                {{ address.slice(0, 6) }}....{{
                  address.slice(-4, address.length)
                }}
              </small>
            </nuxt-link>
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
            class="d-flex justify-content-center order-lg-2 order-1 animate__animated animate__fadeInRight"
          >
            <div class="dropdown">
              <button
                id="dropdownMenuButton"
                class="btn text-primary dropdown-toggle ml-lg-4"
                type="button"
                data-toggle="dropdown"
                aria-haspopup="true"
                aria-expanded="false"
                @click="isDropdownActive = !isDropdownActive"
              >
                <span class="crop">ENGLISH</span>
              </button>
              <div
                class="dropdown-menu shadow-primary"
                :class="{ show: isDropdownActive }"
                aria-labelledby="dropdownMenuButton"
              >
                <a class="dropdown-item" href="#">Ru</a>
                <a class="dropdown-item" href="#">Arm</a>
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
        <!-- <ul class="ml-auto navbar-nav ml-auto">
          <li v-if="address" class="nav-item dropdown text-white">
            <a href="#" class="nav-link m-0 p-0">
              <span class="d-none d-sm-inline text-white"
                >{{ address.slice(0, 5) }}...{{ address.slice(-5) }}</span
              >
              <img
                src="~/assets/images/check.png"
                alt
                height="48"
                class="rounded-circle mx-2"
              />
            </a>
            <b-dropdown-item href="#">My Profile</b-dropdown-item>
          <hr>
          </li>
        </ul> -->
      </div>
    </div>
  </header>
</template>

<script>
import { mapGetters, mapActions } from "vuex";

export default {
  components: {},
  // props: ["isDropdownActive", "isNavbarOpen", "isModalOpen"],
  data() {
    return {
      menuItems: [],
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
    handleNavBar() {
      this.isNavbarOpen = !this.isNavbarOpen;
      if (this.isNavbarOpen) {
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
<style scoped></style>
