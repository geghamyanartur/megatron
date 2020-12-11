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
              <a class="nav-link navbar-text" href="#">Home</a>
            </li>
            <li class="nav-item">
              <a class="nav-link navbar-text" href="#">About</a>
            </li>
            <li class="nav-item">
              <a class="nav-link navbar-text" href="#">Contract</a>
            </li>
            <!-- <li>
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
                  EN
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
            </li> -->
          </ul>
          <div class="animate__animated animate__fadeInRight">
            <p v-if="address" class="text-gradient-warning-border mb-0">
              <small>
                {{ address.slice(0, 6) }}....{{
                  address.slice(-4, address.length)
                }}
              </small>
            </p>
            <button
              v-else
              class="btn btn-danger-second px-4 py-2 rounded font-weight-bold mt-lg-0 mt-2 text-nowrap"
              type="button"
              @click="$nuxt.$emit('openPopup')"
            >
              Unlock Wallet
            </button>
          </div>
        </div>
        <div
          class="d-flex align-items-center animate__animated animate__fadeInRight"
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
              EN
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
          <button
            class="navbar-toggler"
            :class="{ 'navbar-toggler-active': isNavbarOpen }"
            type="button"
            data-toggle="collapse"
            data-target="#collapsibleNavbar"
            @click="isNavbarOpen = !isNavbarOpen"
          >
            <span class="navbar-toggler-icon"></span>
            <span class="navbar-toggler-icon"></span>
            <span class="navbar-toggler-icon"></span>
          </button>
        </div>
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
  props: ["isDropdownActive", "isNavbarOpen", "isModalOpen"],
  data() {
    return {
      menuItems: [],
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
      console.log(this.isNavbarOpen);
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
