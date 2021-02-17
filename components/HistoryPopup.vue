<template>
  <div v-if="value">
    <div class="modal" :class="{ show: value }">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h4 class="modal-title m-auto pl-4">{{ $t("history.game") }}</h4>
            <button type="button" class="close" @click="$emit('input', false)">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                class="close-btn"
              >
                <path
                  d="M18 6L6 18"
                  stroke="white"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ></path>
                <path
                  d="M6 6L18 18"
                  stroke="white"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ></path>
              </svg>
            </button>
          </div>
          <div class="modal-body text-center">
            <statistics 
              :title="`${planet.title} wheel`"
              :icon="planet.img"
              isPlanet='true'
              :textClass="planet.generalClass"
            >
              <div class="table-responsive">
                <table class="table table-statistics mb-0">
                  <tr> 
                    <th class="pl-3">GAME ID</th>
                    <th>{{ $t("history.date") }}</th>
                    <th>{{ $t("history.address") }} 1</th>
                    <th>{{ $t("history.address") }} 2</th>
                    <th>{{ $t("history.address") }} 3</th>
                    <th>{{ $t("history.address") }} 4</th>
                    <th>{{ $t("history.address") }} 5</th>
                  </tr>
                  <tr v-for="n in 5" :key="n">
                    <td class="font-weight-normal pl-3">0000000{{ n }}</td>
                    <td class="text-nowrap">02/12/2020</td>
                    <td v-for="m in 5" :key="m">
                      <span
                        :class="n == m ? `text-gradient-${planet.generalClass}-border` : ''"
                      >
                        0xfa3b...A8K9
                      </span>
                    </td>
                  </tr>
                </table>
              </div>
            </statistics>
          </div>
        </div>
      </div>
      <button
        class="modal-backdrop fade border-0"
        :class="{ 'backdrop-show': value }"
        type="button"
        @click="$emit('input', false)"
      ></button>
      <!--  -->
    </div>
  </div>
</template>
<script>
import { mapGetters } from "vuex";
import { PLANETS } from "@/constants/planets.js";

export default {
  props: {
    value: {
      type: Boolean,
      required: true,
    },
    index: {
      required: true,
    },
  },
  data() {
    return {
      planets: PLANETS,
    };
  },
  computed: {
    localValue: {
      get: function () {
        return this.value;
      },
      set: function (val) {
        this.$emit("input", val);
      },
    },
    planet() {
      return PLANETS[this.index];
    },

    ...mapGetters({
      stats: "stats/data",
      address: "auth/address",
      player: "auth/player",
      balance: "auth/balance",
    }),
  },
};
</script>

<style lang="scss" scoped>
.show {
  display: block;
}

.modal-title {
  font-family: Quicksand, sans-serif;
  font-size: 18px;
  font-weight: 500;
  @include media-breakpoint-up(md) {
    font-size: 28px;
    font-weight: 700;
  }
}

.close-btn {
  width: 18px;
  height: 18px;

  @include media-breakpoint-up(md) {
    width: 24px;
    height: 24px;
  }
}

.backdrop-show {
  background-color: rgb(0, 0, 0);
  opacity: 0.7;
  cursor: default;
}

.modal-body {
  background: transparent;
  height: auto;
  padding: 0;
  border-radius: 4px;
  padding: 13px 32px 8px;
  height: 100%;
  &-text {
    color: #a19fb7;
  }

  @include media-breakpoint-up(sm) {
    padding: 13px 60px 8px;
  }
}

.modal-header {
  background: transparent;
  display: flex;
  font-size: 18px;
  color: #8c94aa;
  text-align: center;
  border-bottom: none;
  padding: 0 0 0.5rem 0;

  @include media-breakpoint-up(sm) {
    padding: 1.5rem 1rem 1rem 0rem;
  }
}
.modal-dialog {
  margin-top: 5rem;
  min-width: 303px;
  background: #060718;
  box-shadow: 0px 25px 40px rgba(0, 0, 0, 0.03);
  z-index: 9999;
  padding: 10px 10px 0;
  border-radius: 4px;
  min-width: auto;
  max-width: 1000px;
  width: auto;
  box-shadow: 0px 5px 42px rgb(252 220 207 / 26%);

  @include media-breakpoint-up(md) {
    margin: 7rem auto 0;
    min-width: 673px;
    padding: 10px 20px 0;
  }
}

.modal-content {
  background: transparent;
  border: none;
  z-index: 9999;
  width: 100%;
  border-radius: 4px;
  @include media-breakpoint-up(md) {
    margin: auto;
  }
}

.modal-header .close {
  opacity: 1;
  outline: none !important;
  margin: 0;
  padding: 0;
}

.close:hover .close-svg {
  fill: #af2961;
}

.modal-footer {
  border: 0;
}
.table {
  color: $text-muted;
  tr {
    &:first-child {
      background: #232435;
    }
    td {
      text-decoration: underline;
      &:first-child,
      &:nth-child(2) {
        text-decoration: none;
      }
    }
    td,
    th {
      text-align: center;
      &:last-child {
        padding-right: 10px;
      }
    }
  }

  td,
  th {
    width: calc(100% / 7);
  }
}
</style>
