<template>
  <section class="my-5 text-center font-weight-bold">
    We are upgrading our system with JUST SWAP for your convenience.<br>
    Be ready with your wallet MTR soon ready to fly ...<br>
    Just fasten your seat belt. 🚀🚀
  </section>
</template>
<script>
export default {};
</script>
<style lang="scss" scoped>
.fade-enter-active,
.fade-leave-active {
  transition: 0.5s;
}

.fade-enter,
.fade-leave-to {
  min-height: 0;
}

.modal {
  display: block;
  visibility: hidden;
  background: transparent;
  background: rgba(0, 0, 0, 0.5);
  color: #222;
  /* transform: scale(0); */
  transition: transform 0.1s;

  &-dialog {
    transform: scaleX(0);
    transition: 0.3s ease;
  }

  &-content {
    border: 0;
    border-radius: 0 15px 0 15px;
  }

  &.open {
    visibility: visible;
    background: rgba(0, 0, 0, 0.5);
    /* transform: scale(1); */

    .modal-dialog {
      transform: scaleX(1);
      transition-delay: 0.3s;
    }
  }
}

.ref-link-input {
  appearance: none;
  border: 0;
  background: transparent;
  color: #fff;
  width: 100%;

  &:hover,
  &:focus {
    border: 0;
    outline: 0;
  }
}

.visible {
  display: block;
}

// .total-wtd {
//   font-size: 30px;
//   @media (min-width: 576px) {
//     font-size: 36px;
//   }
//   line-height: 143%;
// }
</style>
