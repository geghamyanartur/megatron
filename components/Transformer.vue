<template>
  <section class="transformer">
    <div class="container">
      <div class="row">
        <div class="col-lg-7 mb-4">
          <statistics
            icon="bookmark"
            title="dividends"
            class="transformer-card transformer-card-first"
          >
            <div class="p-4">
              <div class="mb-4 d-flex justify-content-between">
                <span>{{ $t("transformer.card.referal_rewards") }}</span>
                <span>0.000 TRX / 0.000 MTR</span>
              </div>
              <div class="d-flex justify-content-between">
                <span>{{ $t("transformer.card.withdrawable") }}</span>
                <span>0.000 TRX / 0.000 MTR</span>
              </div>
              <p class="text-muted smaller">{{ $t("transformer.card.referral_included") }}</p>
              <div class="d-lg-flex align-items-center text-center mt-5">
                <span class="text-muted smaller"
                  >{{ $t("transformer.card.transaction") }}</span
                >
                <button
                  class="btn btn-danger-second text-uppercase mt-4 mb-sm-4 btn-sm ml-auto"
                >
                  {{ $t("transformer.card.withdraw") }}
                </button>
              </div>
            </div>
          </statistics>
        </div>

        <div class="col-lg-7">
          <statistics
            icon="user"
            title="referral program"
            class="transformer-card"
          >
            <div
              class="card-header rounded-0 border-bottom d-flex justify-content-between"
            >
              <p class="mb-0 small">{{ $t("transformer.card.link") }}</p>
              <p class="mb-0 small"><u>TAKAT...yEakW</u></p>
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
              <div class="d-flex justify-content-between flex-sm-row">
                <p class="small">{{ $t("transformer.card.payout") }}</p>
                <p class="small">0.000 TRX / 0.000 MTR</p>
              </div>
            </div>
          </statistics>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import Statistics from "~/components/Statistics";

export default {
  components: {
    Statistics,
  },
};
</script>

<style></style>
