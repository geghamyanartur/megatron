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
                <div class="square-block rounded-circle">
                  <img src="~/assets/images/wheel.svg" class="square-img" />
                </div>
              </div>
            </div>
            <div class="modal-body">
              <div class="text-center">
                <h3 class="text-center mx-auto text-uppercase w-75">
                  <span class="text-gradient-orange font-weight-bold"
                    >Try your luck
                  </span>
                  <span class="text-white">&</span>
                  <span class="text-gradient-orange font-weight-bold"
                    >win 400% TRX instantly</span
                  >
                </h3>
              </div>
              <div class="text-center">
                <button
                  class="btn btn-danger-second btn-unlock-wallet rounded font-weight-bold mt-4"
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
  position: relative;
  @include media-breakpoint-up(sm) {
    max-width: 512px;
  }
  &:after {
    content: "";
    position: absolute;
    left: -4px;
    right: -4px;
    top: -4px;
    bottom: -4px;
    border-radius: inherit;
    z-index: -1;
    background: linear-gradient($orange-gradient);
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
    &::after {
      content: "";
      position: absolute;
      padding-bottom: 100%;
      left: -2px;
      right: 1px;
      top: -2px;
      bottom: -2px;
      background: linear-gradient($orange-gradient);
      border-radius: inherit;
      z-index: -1;
      margin: 3%;
    }
  }
  &-img {
    position: relative;
    left: -2px;
    right: -2px;
    top: -2px;
    bottom: -2px;
  }
}
</style>
