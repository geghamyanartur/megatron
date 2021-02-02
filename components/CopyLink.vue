<template>
  <div>
    <input
      class="tron-link position-absolute"
      style="opacity: 0"
      type="text"
      :value="refLink"
    />
    <div class="d-md-flex flex-column text-center align-items-center p-4">
      <p class="mb-xl-0 pr-xl-2 small">
        <u ref="refId">
          {{ refLink }}
        </u>
      </p>
      <div class="tooltip-container mt-3 mb-2 mb-xl-0">
        <button
          class="btn btn-outline-danger p-0 text-uppercase smaller copy-btn font-weight-bold"
          @click="copyLink"
        >
          <span class="btn-outline-danger-text px-4 py-1">
            {{ $t("partners.copy") }}
          </span>
        </button>
        <span class="tooltip tron-tooltip" v-html="tooltipText">
          {{ $t("partners.copy") }}
        </span>
      </div>
    </div>
  </div>
</template>
<script>
import player from "@/mixins/player";

export default {
  
  mixins: [player],
  computed: {
    refLink() {
      return `${window.location.origin}/?r=${this.address}`;
    },
  },
  methods: {
    copyLink() {
      let textToCopy = document.querySelector(".tron-link");
      textToCopy.select();
      try {
        document.execCommand("copy");
        this.tooltipText = "Copied";
      } catch (err) {
        alert("Oops, unable to copy");
      }
    },
  },
  data() {
    return {
      tooltipText: "copy",
    };
  },
};
</script>
