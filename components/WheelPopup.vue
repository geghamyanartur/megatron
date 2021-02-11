<template>
  <transition name="fade">
    <div v-if="value">
      <div class="modal fade" :class="{ show: value }">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content shadow-primary">
            <div class="modal-header card bg-dark">
              <button
                type="button"
                class="close pr-4"
                @click="$emit('input', false)"
              >
                <img src="~/assets/images/icon/closep.svg" />
              </button>
              <div class="w-50 text-center mx-auto">
                <div class="square-block">
                  <div class="square-box"></div>

                  <div class="square-box">
                    <div v-for="n in 5" :key="n" class="user-number">
                      {{ n }}
                    </div>
                  </div>

                  <div class="square-box">
                    <div v-for="n in 5" :key="n" class="polygon">
                      <p class="mb-2 user-address"></p>
                      <div class="user-avatar-content square-block">
                        <img class="user-avatar square-img" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="modal-body">
              <div class="text-center">
                <h3 class="text-gradient-warning text-center mt-4">
                  Try your luck &<br />
                  win 400% TRX instantly
                </h3>
              </div>
              <div class="text-center">
                <button
                  class="btn btn-danger-second btn-unlock-wallet rounded font-weight-bold mt-5"
                  @click="
                    $nuxt.$emit('openWheelPopup');
                    $router.push('/wheel');
                  "
                  type="button"
                >
                  TRY NOW
                </button>
              </div>
            </div>
          </div>
        </div>
        <button
          class="modal-backdrop fade border-0"
          :class="{ 'backdrop-show': value }"
          type="button"
          @click="$emit('input', false)"
        ></button>
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  props: {
    value: {
      type: Boolean,
      required: true,
    },
  },
};
</script>

<style lang="scss" scoped>
@import '@/assets/scss/_wheel.scss';

// Animation
.show {
  display: block;
  z-index: 9999;
}

.modal-dialog {
  z-index: 9999;
}

.backdrop-show {
  opacity: 0.7;
  cursor: default;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s;
}
.fade-enter,
.fade-leave-to {
  opacity: 0;
}

.modal-content {
  background: $dark;
  top: 70px;
  max-width: 343px;
  margin: 0 auto;
  @include media-breakpoint-up(sm) {
    max-width: 512px;
  }
}

.modal-header {
  justify-content: center;
  position: relative;
  border: none;
  & .close {
    position: absolute;
    right: 10px;
    top: 45px;
    padding: 0;
    margin-right: 0;
  }
}
.modal-body {
  padding-bottom: 50px;
}
  .square {
    &-block {
      margin-top: -50%;
  }
}

</style>
