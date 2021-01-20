<template>
  <footer class="footer">
    <div class="container">
      <div class="row justify-content-between align-items-center">
        <div class="col-lg-4 text-lg-left text-center">
          <nuxt-link class="navbar-brand mr-0" to="/">
            <img class="w-100" src="~/assets/images/icon/logo-text.svg" />
            <!-- <p class="navbar-brand-text">
              <span class="mega-text">mega</span>
              tron
            </p> -->
          </nuxt-link>
        </div>
        <div class="col-lg-4 text-center">
        </div>
        <div class="col-lg-4">
          <ul
            class="navbar-nav flex-row justify-content-lg-end justify-content-center"
          >
            <li class="nav-item mr-2">
              <a class="nav-link nav-icon" href="https://twitter.com/MegaTron_MTR" target="_blank">
                <img src="~/assets/images/icon/twitter.svg" alt="" />
              </a>
            </li>
            <li class="nav-item mr-2">
              <a class="nav-link nav-icon" href="https://t.me/MegaTron_Global" target="_blank">
                <img src="~/assets/images/icon/telegram.svg" alt="" />
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link nav-icon" href="https://www.facebook.com/MegaTron01010" target="_blank">
                <img src="~/assets/images/icon/facebook.svg" alt="" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
import { mapGetters, mapActions } from "vuex";

export default {
  components: {},
  data() {
    return {
      menuItems: [],
      // projectName: process.env.APP_NAME,
    };
  },
  computed: {
    ...mapGetters({
      address: "auth/address",
    }),
    year() {
      return new Date().getFullYear();
    },
  },
  methods: {
    ...mapActions({
      login: "auth/login",
    }),
  },
};
</script>
