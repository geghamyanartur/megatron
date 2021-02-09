<template>
  <div class="alert d-flex flex-row p-0 mb-4 animate__animated animate__fadeIn">
    <div class="dashboard-alert-text d-flex align-items-center">
      <img
        src="../assets/images/icon/info-circle.svg"
        class="image-content-img"
      />
    </div>
    <div class="d-flex flex-md-row align-items-center border-left w-100">
      <div class="d-flex dashboard-alert">
        <span class="dashboard-alert-text">
          <slot name="body"></slot>
        </span>
      </div>
      <button
        class="btn btn-danger-second btn-sm text-uppercase No shadow ml-auto mr-4"
        @click="handle"
      >
        {{ $t("alert.claim") }}
      </button>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    onClick: {
      type: Function,
      required: true,
    },
  },
  methods: {
    async handle() {
      try {
        await this.onClick();
      } catch (err) {
        console.error(err);
      }
    },
  },
};
</script>

<style lang="scss" scoped></style>
