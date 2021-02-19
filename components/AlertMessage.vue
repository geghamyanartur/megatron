<template>
  <transition name="fade">
    <div v-if="value" class="alert-content">
      <div class="card shadow-info rounded">
        <div class="card-body">
          <div class="d-flex">
            <div>
              <div
                class="square-block btn-danger-second rounded-circle shadow-none mr-3 my-0"
              >
                <img
                  src="~assets/images/exclamation-mark.svg"
                  class="square-img p-sm-2 p-1"
                />
              </div>
            </div>
            <p>
              Due to new high transaction fees it's recommended to make a
              withdrawal only
              <span class="font-weight-bold">once a week</span>
            </p>
          </div>
          <div class="text-right">
            <button
              @click="$emit('input', false)"
              class="btn btn-outline-danger text-uppercase smaller copy-btn font-weight-bold"
            >
              <span class="btn-outline-danger-text px-4 py-2 text-nowrap"> ok </span>
            </button>
          </div>
        </div>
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
.square {
  &-img {
    object-fit: contain;
  }
  &-block {
    width: 32px;
  }
}
.alert {
  &-content {
    position: fixed;
    right: 30px;
    bottom: 45px;
    left: 30px;
    margin-left:auto;
    @include media-breakpoint-up(sm) {
      width: 420px;
    }
  }
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s;
}

.fade-enter,
.fade-leave-to {
  opacity: 0;
}
</style>
