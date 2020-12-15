<template>
  <section class="transformer">
    <div class="container">
      <div class="row">
        <div class="col-lg-7 mb-4">
          <statistics
            icon="bookmark"
            :title="$t('transformer.card.title')"
            class="transformer-card transformer-card-first"
          >
            <div class="p-4">
              <div
                class="mb-4 d-flex flex-sm-row flex-column justify-content-between align-items-center"
              >
                <span>{{ $t("transformer.card.referal_rewards") }}</span>
                <span>0.00 TRX + 0.00 MTR</span>
              </div>
              <div
                class="d-flex flex-sm-row flex-column justify-content-between align-items-center"
              >
                <span>{{ $t("transformer.card.withdrawable") }}</span>
                <span>0.00 TRX + 0.00 MTR</span>
              </div>
              <p class="text-muted smaller text-sm-left text-center">
                {{ $t("transformer.card.referral_included") }}
              </p>
              <div class="d-lg-flex text-center mt-5">
                <p class="text-muted smaller pr-lg-2">
                  {{ $t("transformer.card.transaction") }}
                </p>
                <div class="text-center ml-auto">
                  <button
                    class="btn btn-danger-second d-lg-block text-uppercase mb-3 btn-sm ml-auto"
                  >
                    {{ $t("transformer.card.withdraw") }}
                  </button>
                  <div>
                    <nuxt-link
                      to="/dashboard"
                      class="text-gradient-warning-border text-capitalize"
                    >
                      {{ $t("transformer.card.view_all") }}
                    </nuxt-link>
                  </div>
                </div>
              </div>
            </div>
          </statistics>
        </div>

        <div class="col-lg-7">
          <statistics
            icon="user"
            :title="$t('transformer.card.ref_program')"
            class="transformer-card"
          >
            <div
              class="card-header rounded-0 border-bottom d-flex justify-content-between"
            >
              <p class="mb-0 small">{{ $t("transformer.card.link") }}</p>
              <p class="mb-0 small">
                <u
                  >{{ address.slice(0, 6) }}....{{
                    address.slice(-4, address.length)
                  }}</u
                >
              </p>
            </div>
            <div class="card-body">
              <table class="table table-noborder mb-4">
                <tbody>
                  <tr>
                    <td class="">
                      1 {{ $t("transformer.card.ref") }}
                      <span class="smaller text-muted ml-2"
                        >5% {{ $t("transformer.card.ref_rewards") }}</span
                      >
                    </td>
                    <td class="font-weight-bold">0</td>
                  </tr>
                  <tr>
                    <td>
                      2 {{ $t("transformer.card.ref") }}
                      <span class="smaller text-muted ml-2"
                        >5% {{ $t("transformer.card.ref_rewards") }}</span
                      >
                    </td>
                    <td class="font-weight-bold">0</td>
                  </tr>
                  <tr>
                    <td>
                      3 {{ $t("transformer.card.ref") }}
                      <span class="smaller text-muted ml-2"
                        >5% {{ $t("transformer.card.ref_rewards") }}</span
                      >
                    </td>
                    <td class="font-weight-bold">0</td>
                  </tr>
                </tbody>
              </table>
              <div class="d-sm-flex justify-content-between text-center">
                <p class="small">{{ $t("transformer.card.payout") }}</p>
                <p class="small">0.00 TRX + 0.00 MTR</p>
              </div>
              <div class="text-sm-right text-center">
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
      </div>
    </div>
  </section>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import Statistics from "~/components/Statistics";

export default {
  components: {
    Statistics,
  },
  computed: {
    ...mapGetters({
      address: "auth/address",
    }),
  },
};
</script>
