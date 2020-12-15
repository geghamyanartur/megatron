<template>
  <section class="faq">
    <div class="container">
      <div class="row">
        <div class="col-lg-6">
          <div>
            <h2 class="text-gradient-secondary font-helvetica-bold">
              {{ $t("faqSection.title") }}
            </h2>
          </div>
          <div>
            <h2 class="text-gradient-warning font-helvetica-bold mb-4">
              {{ $t("faqSection.look_here") }}
            </h2>
          </div>
          <form action="" class="position-relative">
            <!-- <input
              type="text"
              class="form-control-secondary bg-dark"
              placeholder="Note"
            /> -->
            <!-- <div class="search-block"> -->
            <!-- <img src="~/assets/images/icon/search.svg" alt="search" /> -->
            <!-- <span>Note</span> -->
            <!-- </div> -->
          </form>
          <img
            src="~/assets/images/megatron.png"
            alt=""
            class="w-100 mt-4 mb-5"
          />
        </div>
        <div class="col-lg-6">
          <div class="accordion-faq">
            <h2 class="text-gradient-secondary faq-title text-uppercase">
              {{ $t("faqSection.title") }}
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
                <div id="headingOne" class="accordion-heading">
                  <button
                    class="btn btn-link accordion-question"
                    data-toggle="collapse"
                    data-target="#collapseOne"
                    aria-expanded="true"
                    aria-controls="collapseOne"
                    @click.prevent="item.isVisible = !item.isVisible"
                  >
                    {{ item.question }}
                    <img
                      src="~/assets/images/icon/angle-down.svg"
                      class="float-right"
                      alt=""
                    />
                  </button>
                </div>
                <transition name="fade">
                  <div
                    v-if="item.isVisible"
                    id="collapseOne"
                    aria-labelledby="headingOne"
                    data-parent="#accordion"
                  >
                    <div class="accordion-answer" v-html="item.answer"></div>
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
      test: this.$t("faqSection.title"),
      accordion: this.$t("faqSection.accordion"),
    };
  },
};
</script>

<style></style>
