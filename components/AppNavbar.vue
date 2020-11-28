<template>
  <header>
    <div class="navbar navbar-expand-lg">
      <div class="container">
        <nuxt-link class="navbar-brand animate__animated animate__fadeInLeft" to="/">
          <img class="w-100" src="~/assets/images/icon/logo-text.svg" />
          <!-- <p class="navbar-brand-text">
            <span class="mega-text">mega</span>
            tron
          </p> -->
        </nuxt-link>

        <div
          id="collapsibleNavbar"
          class="collapse navbar-collapse justify-content-end"
          :class="{ show: isNavbarOpen }"
        >
          <ul class="navbar-nav m-auto">
            <li class="nav-item">
              <a class="nav-link navbar-text" href="#">Home</a>
            </li>
            <li class="nav-item">
              <a class="nav-link navbar-text" href="#">About</a>
            </li>
            <li class="nav-item">
              <a class="nav-link navbar-text" href="#">Contract</a>
            </li>
          </ul>
          <ul class="navbar-nav flex-row animate__animated animate__fadeInRight">
            <li class="nav-item mr-2">
              <a class="nav-link nav-icon" href="#">
                <img src="~/assets/images/icon/telegram.svg" alt="" />
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link nav-icon px-0" href="#">
                <img src="~/assets/images/icon/facebook.svg" alt="" />
              </a>
            </li>
          </ul>
        </div>
        <div class="d-flex align-items-center animate__animated animate__fadeInRight">
          <div class="dropdown">
            <button
              id="dropdownMenuButton"
              class="btn text-primary dropdown-toggle ml-lg-4"
              type="button"
              data-toggle="dropdown"
              aria-haspopup="true"
              aria-expanded="false"
              @click="$nuxt.$emit('toggleDropdown')"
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
            :class="{'navbar-toggler-active': isNavbarOpen}"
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
import { mapGetters, mapActions } from 'vuex';

export default {
  components: {},
  props: ['isDropdownActive'],
  data() {
    return {
      menuItems: [],
      isNavbarOpen: false,
    };
  },
  computed: {
    ...mapGetters({
      address: 'auth/address',
    }),
  },
  methods: {
    ...mapActions({
      login: 'auth/login',
    }),
  },
};
</script>