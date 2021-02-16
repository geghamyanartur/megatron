<template>
  <transition name="fade">
    <div v-if="value">
      <div class="modal fade" :class="{ show: value }">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content shadow-primary border-0">
            <div class="modal-header border-0">
              <button
                type="button"
                class="close p-0"
                @click="$emit('input', false)"
              >
                <img src="~/assets/images/icon/closep.svg" />
              </button>
            </div>
            <div class="modal-body d-flex align-items-center flex-column justify-content-center">
                <div class="square-block w-50 rounded-circle">
                  <div class="square-img bg-dark rounded-circle text-center d-flex align-items-center justify-content-center flex-column">
                    <h3 class="text-uppercase">
                      you
                    </h3>
                    <h1 class="text-uppercase font-weight-bold">
                      win
                    </h1>
                  </div>
              </div>
              <div class="prize-block mt-n4">
                <div class="bg-dark p-3 prize text-nowrap">
                  <span class="h3 font-weight-bold">
                    {{ prize }}
                  </span>
                  TRX
                </div>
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
    prize: {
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
  color: white;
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
  box-shadow: none;
  background: transparent;
  max-width: 343px;
  min-height: 300px;
  margin: 0 auto;
  background-image: url('~assets/images/coins.png'), url('~assets/images/confetti.png');
  background-repeat: no-repeat;
  background-size: 100%;
  background-position: center 35%, -25px -35px;

  @include media-breakpoint-up(sm) {
    max-width: 512px;
    min-height: 512px;
    background-size: auto, cover;
    background-position: center 35%, 400% -35px;
  }

  .square{
    &-img {
      border: 2px solid $orange;
    }

    &-block {
      &:before {
        content: "";
        position: absolute;
        left: -15px;
        right: -15px;
        top: -15px;
        bottom: -15px;
        border-radius: inherit;
        background: $dark;
      }
    }
  }
}
.prize {
  color: white;
  position: relative;
  &,
  &:after,
  &-block {
    border-radius: 20% 120% 120% 20% / 60%;
  }

  &:after {
    content: '';
    position: absolute;
    left: -5px;
    right: -5px;
    top: -5px;
    bottom: -5px;
    border: 5px dotted wheat;

  }
  &-block {
    padding: 7px;
    z-index: 2;
    background: linear-gradient($orange-gradient);
  }
}
</style>
