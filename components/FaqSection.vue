<template>
  <section 
    v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
    class="faq animate__animated animated"
  >
    <div class="container">
      <div class="row">
        <div class="col-lg-6">
          <div>
            <h2 class="text-gradient-secondary font-helvetica-bold">
              {{ $t("faqSection.title") }}
            </h2>
          </div>
          <div>
            <h2 class="text-gradient-orange font-helvetica-bold mb-4">
              {{ $t("faqSection.look_here") }}
            </h2>
          </div>
          <img
            src="~/assets/images/megatron.png"
            alt=""
            class="w-100 mt-4 mb-5"
          />
        </div>
        <div class="col-lg-6">
          <div class="accordion-faq">
            <h2 class="text-gradient-secondary faq-title text-uppercase">
              {{ $t("faqSection.faq") }}
            </h2>
            <div id="accordion" class="accordion">
              <div
                v-for="(item, index) in accordion"
                :key="index"
                class="accordion-item"
                :class="{
                  active: item.isVisible,
                  'border-bottom': index != Object.keys(accordion).length - 1,
                }"
              >
                <div class="accordion-heading">
                  <button
                    class="btn btn-link accordion-question"
                    @click.prevent="item.isVisible = !item.isVisible"
                  >
                    {{ item.question }}
                    <img
                      src="~/assets/images/icon/angle-down.svg"
                      class="float-right arrow"
                      alt=""
                    />
                  </button>
                </div>
                <transition name="fade">
                  <div
                    class="accordion-answer overflow-hidden p-0"
                    v-if="item.isVisible"
                  >
                    <p v-html="item.answer"></p>
                  </div>
                </transition>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script>
export default {
  data() {
    return {
      accordion: this.$t("faqSection.accordion"),
    };
  },
};
</script>
<style lang="scss" scoped>
.fade-enter-active,
.fade-leave-active {
  transition: 0.5s;
}
.fade-enter,
.fade-leave-to {
  max-height: 0;
  opacity: 0;
}

.faq {
  &-title {
    font-size: 24px;
    line-height: 39px;
    font-weight: bold;
    @include media-breakpoint-up(lg) {
      margin-bottom: 35px;
      font-size: 32px;
      line-height: 39px;
      font-weight: bold;
    }
  }
}
</style>
