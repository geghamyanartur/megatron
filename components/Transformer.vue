<template>
  <section class="transformer transformer-card-first">
    <div class="container">
      <div class="row">
        <div v-inview:animate="'animate__fadeInUp'" class="col-lg-7 mb-4 animate__animated">
          <statistics
            icon="bookmark"
            :title="$t('transformer.card.title')"
            class="transformer-card "
          >
            <div class="p-4">
              <div
                class="mb-4 d-flex flex-sm-row flex-column justify-content-between align-items-center"
              >
                <span>Passive income:</span>
                <span>{{ player.totalIncome.toFixed(2) }} MTR</span>
              </div>
              <div
                class="mb-4 d-flex flex-sm-row flex-column justify-content-between align-items-center"
              >
                <span>{{ $t("transformer.card.referal_rewards") }}</span>
                <span
                  >{{
                    (
                      player.directReferralReward +
                      player.matchingReferralReward
                    ).toFixed(2)
                  }}
                  MTR</span
                >
              </div>
              <div
                class="d-flex flex-sm-row flex-column justify-content-between align-items-center"
              >
                <span>{{ $t("transformer.card.withdrawable") }}</span>
                <span
                  >{{
                    (
                      player.directReferralReward +
                      player.matchingReferralReward +
                      player.totalIncome
                    ).toFixed(2)
                  }}
                  MTR</span
                >
              </div>
              <p class="text-muted smaller text-sm-left text-center">
                {{ $t("transformer.card.referral_included") }}
              </p>
              <div class="mt-5">
                <div
                  class="d-flex justify-content-center justify-content-sm-end align-items-center flex-sm-row flex-column mb-4"
                >
                  <p
                    class="text-muted smaller text-center text-sm-right mt-4 mr-sm-4"
                  >
                    {{ $t("transformer.card.transaction") }}
                  </p>
                  <button
                    class="btn btn-danger-second d-lg-block text-nowrap text-uppercase btn-sm"
                    @click="$emit('claim-all')"
                  >
                    {{ $t("transformer.card.claim_all") }}
                  </button>
                </div>
                <div class="text-center mb-3">
                  <nuxt-link
                    to="/dashboard"
                    class="text-gradient-warning-border text-capitalize pb-1"
                  >
                    {{ $t("transformer.card.details") }}
                  </nuxt-link>
                </div>
              </div>
            </div>
          </statistics>
        </div>

        <div v-inview:animate="'animate__fadeInUp'" class="col-lg-7 animate__animated">
          <statistics
            class="transformer-card"
            v-if="address"
            icon="ticket"
            :title="$t('partners.title_link')"
          >
            <input
              class="tron-link position-absolute"
              style="opacity: 0"
              type="text"
              :value="refLink"
            />
            <div class="d-xl-flex text-center align-items-center p-4">
              <p class="mb-xl-0 pr-xl-2 small">
                <u ref="refId">
                  {{ refLink }}
                </u>
              </p>
              <div class="tooltip-container ml-auto mb-2 mb-xl-0">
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
          </statistics>

          <statistics
            icon="user"
            :title="$t('transformer.card.ref_program')"
            class="transformer-card"
          >
            <div
              class="card-header rounded-0 border-bottom d-flex justify-content-between"
            >
              <p class="small mb-0">{{ $t("transformer.card.payout") }}</p>
              <p class="small mb-0">
                <i-count-up
                  :delay="1000"
                  :end-val="Number(player.teamPartners.reduce((n, t) => n + t, 0))"
                  :options="{ separator: ',' }"
                />
              </p>
            </div>

            <div class="card-body">
              <table class="table table-noborder mb-4">
                <tbody>
                  <tr>
                    <td class="">
                      1st Level
                      <span class="smaller text-muted ml-2"
                        >(10% {{ $t("transformer.card.ref_rewards") }})</span
                      >
                    </td>
                    <td class="font-weight-bold">
                      <i-count-up
                        :delay="1000"
                        :end-val="player.teamPartners[0]"
                        :options="{ separator: ',' }"
                      />
                    </td>
                  </tr>
                  <tr>
                    <td>
                      2nd Level
                      <span class="smaller text-muted ml-2"
                        >(3% {{ $t("transformer.card.ref_rewards") }})</span
                      >
                    </td>
                    <td class="font-weight-bold">
                      <i-count-up
                        :delay="1000"
                        :end-val="player.teamPartners[1]"
                        :options="{ separator: ',' }"
                      />
                    </td>
                  </tr>
                  <tr>
                    <td>
                      3rd Level
                      <span class="smaller text-muted ml-2"
                        >(3% {{ $t("transformer.card.ref_rewards") }})</span
                      >
                    </td>
                    <td class="font-weight-bold">
                      <i-count-up
                        :delay="1000"
                        :end-val="player.teamPartners[2]"
                        :options="{ separator: ',' }"
                      />
                    </td>
                  </tr>
                </tbody>
              </table>
              <div class="text-center mb-3">
                <nuxt-link
                  to="/partners"
                  class="text-gradient-warning-border text-capitalize"
                >
                  {{ $t("transformer.card.view_all") }}
                </nuxt-link>
              </div>
            </div>
          </statistics>
        </div>

        <div v-inview:animate="'animate__fadeInUp'" class="col-12 animate__animated">
          <div class="card mt-sm-5 mt-4">
            <div class="card-body">
              <div class="row">
                <div class="col-lg-4 text-center">
                  <div class="image-content">
                    <img
                      src="~/assets/images/icon/shield-done.svg"
                      class="image-content-img"
                      alt=""
                    />
                  </div>
                  <h5 class="title">{{ $t("card.title_projects") }}</h5>
                  <p class="small">
                    {{ $t("card.title_projects_text") }}
                  </p>
                </div>
                <div class="col-lg-4 text-center">
                  <div class="image-content">
                    <img
                      src="~/assets/images/icon/bookmark.svg"
                      class="image-content-img"
                      alt=""
                    />
                  </div>
                  <h5 class="title">{{ $t("card.title_dividend") }}</h5>
                  <p class="small">
                    {{ $t("card.title_dividend_text") }}
                  </p>
                </div>
                <div class="col-lg-4 text-center">
                  <div class="image-content">
                    <img
                      src="~/assets/images/icon/user.svg"
                      class="image-content-img"
                      alt=""
                    />
                  </div>
                  <h5 class="title">{{ $t("card.title_referral") }}</h5>
                  <p class="small">
                    {{ $t("card.title_referral_text") }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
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
