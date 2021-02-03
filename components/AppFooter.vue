<template>
  <footer class="footer">
    <div class="container">
      <div class="row justify-content-between align-items-center">
        <div class="col-lg-3 text-lg-left text-center">
          <nuxt-link class="navbar-brand mr-0" to="/">
            <img class="w-100" src="~/assets/images/icon/logo-text.svg" />
            <!-- <p class="navbar-brand-text">
              <span class="mega-text">mega</span>
              tron
            </p> -->
          </nuxt-link>
        </div>
        <div class="col-lg-6 text-center">
          <ul class="navbar-nav flex-lg-row flex-column justify-content-center">
            <li class="nav-item mr-2">
              <a class="nav-link p-3" href="#"> Smart Contract </a>
            </li>
            <li class="nav-item mr-2">
              <a class="nav-link p-3" href="#"> Whitepaper </a>
            </li>
            <li class="nav-item mr-2">
              <a class="nav-link p-3" href="#"> Statistics </a>
            </li>
          </ul>
        </div>
        <div class="col-lg-3">
          <ul
            class="navbar-nav flex-row justify-content-lg-end justify-content-center"
          >
            <li class="nav-item mr-2">
              <a
                class="nav-link nav-icon"
                href="https://twitter.com/MegaTron_MTR"
                target="_blank"
              >
                <img src="~/assets/images/icon/twitter.svg" alt="" />
              </a>
            </li>
            <li class="nav-item mr-2">
              <a
                class="nav-link nav-icon"
                href="https://t.me/MegaTron_Global"
                target="_blank"
              >
                <img src="~/assets/images/icon/telegram.svg" alt="" />
              </a>
            </li>
            <li class="nav-item">
              <a
                class="nav-link nav-icon"
                href="https://www.facebook.com/MegaTron01010"
                target="_blank"
              >
                <img src="~/assets/images/icon/facebook.svg" alt="" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </footer>
</template>
