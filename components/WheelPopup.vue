<template>
  <transition name="fade">
    <div v-if="value">
      <div class="modal fade" :class="{ show: value }">
        <div class="modal-dialog">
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
                <div class="square-block" :class="wheelClass">
                  <div class="square-box"></div>

                  <div class="square-box">
                    <div v-for="n in 5" :key="n" class="user-number">
                      {{ n }}
                    </div>
                  </div>

                  <div class="square-box">
                    <div v-for="n in 5" :key="n" class="polygon">
                      <p class="mb-2 user-address">
                        <small>11hugy56</small>
                      </p>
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
                  Try your luck & 
                  win 400% instantly
                </h3>
              </div>
              <div class="text-center">
                <button
                  class="btn btn-danger-second btn-unlock-wallet rounded font-weight-bold mt-5"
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

    & svg {
      height: 30px;
      width: 24px;
      @include media-breakpoint-up(md) {
        width: 34px;
      }
    }
  }
}
.modal-body {
    padding-bottom: 50px;
}
.modal-title {
  font-size: 16px;
  @include media-breakpoint-up(md) {
    font-size: 24px;
  }
}

.text {
  font-size: 13px;
  line-height: 24px;
  margin-bottom: 22px;

  @include media-breakpoint-up(lg) {
    font-size: 20px;
    line-height: 36px;
    margin-bottom: 41px;
  }
}

.tron-link {
  color: #ff9e2c;
  font-weight: 700;

  @include media-breakpoint-up(lg) {
    font-weight: normal;
  }
}

.btn-tron,
.btn-klever {
  text-transform: uppercase;
  font-weight: 700;
  font-size: 10px;
  color: #fff;
  border-radius: 8px;
  border: none;
  padding: 16px 0;
  @include media-breakpoint-up(lg) {
    font-size: 14px;
    padding: 21px 0;
  }
}

.btn-tron {
  background: linear-gradient(
    136.67deg,
    rgba(218, 50, 56, 0.8) 8.34%,
    rgba(237, 119, 16, 0.8) 95.26%
  );
  box-shadow: 0px 0px 15px #b61d39;
}

.btn-klever {
  background: linear-gradient(134.21deg, #74b49b 7.79%, #5c8d89 92.57%);
  box-shadow: 0px 0px 15px #5c8d89;
}

.planet-block-border:after {
  content: none;
}
.shadow-danger {
  .planet-block-border-text {
    color: $danger;
    opacity: 0.8;
  }
  path {
    opacity: 0.8;
  }
}
.card {
  &-body {
    @include media-breakpoint-up(lg) {
      height: 310px;
    }
    @include media-breakpoint-up(xl) {
      height: 273px;
    }
  }

  .square {
    &-block {
      margin-top: -25%;
      @include media-breakpoint-up(lg) {
        margin-top: -30px;
        margin-bottom: -30px;
      }
      .user {
        &-avatar {
          border-radius: 50%;
          width: 90%;
          height: 90%;
        }
        &-number {
          position: absolute;
          color: white;
          font-size: 10px;

          &:nth-child(1) {
            top: 14%;
            right: 25%;
            transform: rotate(45deg);
          }
          &:nth-child(2) {
            top: 61%;
            right: 9%;
            transform: rotate(98deg);
          }
          &:nth-child(3) {
            bottom: 5%;
            right: 49%;
            transform: rotate(180deg);
          }
          &:nth-child(4) {
            top: 61%;
            left: 9%;
            transform: rotate(-111deg);
          }
          &:nth-child(5) {
            top: 16%;
            left: 22%;
            transform: rotate(-35deg);
          }
        }
      }
      &.win {
        &-1 {
          & .square-box:not(:first-child) {
            transform: rotate(324deg) !important;
            animation-play-state: paused;
          }
        }
        &-2 {
          & .square-box:not(:first-child) {
            transform: rotate(252deg) !important;
            animation-play-state: paused;
          }
        }
        &-3 {
          & .square-box:not(:first-child) {
            transform: rotate(180deg) !important;
            animation-play-state: paused;
          }
        }
        &-4 {
          & .square-box:not(:first-child) {
            transform: rotate(108deg) !important;
            animation-play-state: paused;
          }
        }
        &-5 {
          & .square-box:not(:first-child) {
            transform: rotate(40deg) !important;
            animation-play-state: paused;
          }
        }
      }
    }
    &-box {
      transition: 1s;
      border-radius: 50%;
    }
  }
}

.planet-block-border:after {
  content: none;
}
</style>