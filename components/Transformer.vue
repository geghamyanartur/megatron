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
              <div
                class="mb-4 d-flex flex-sm-row flex-column justify-content-between align-items-center"
              >
                <span>Referral rewards:</span>
                <span>0.000 TRX / 0.000 MTR</span>
              </div>
              <div
                class="d-flex flex-sm-row flex-column justify-content-between align-items-center"
              >
                <span>Withdrawable:</span>
                <span>0.000 TRX / 0.000 MTR</span>
              </div>
              <p class="text-muted smaller text-sm-left text-center">
                Referral rewards included
              </p>
              <div class="d-lg-flex text-center mt-5">
                <p class="text-muted smaller pr-lg-2">
                  You should have 1-2 MTR for the transaction fee
                </p>
                <div class="text-center ml-auto">
                  <button
                    class="btn btn-danger-second d-lg-block text-uppercase mb-3 btn-sm ml-auto"
                  >
                    Withdraw
                  </button>
                  <div>
                    <nuxt-link
                      to="/dashboard"
                      class="text-gradient-warning-border text-capitalize"
                    >
                      View all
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
            title="referral program"
            class="transformer-card"
          >
            <div
              class="card-header rounded-0 border-bottom d-flex justify-content-between"
            >
              <p class="mb-0 small">Your referral link:</p>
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
                      1 Referral
                      <span class="smaller text-muted ml-2">
                        5% Referral rewards
                      </span>
                    </td>
                    <td class="font-weight-bold">0</td>
                  </tr>
                  <tr>
                    <td>
                      2 Referral
                      <span class="smaller text-muted ml-2"
                        >5% Referral rewards</span
                      >
                    </td>
                    <td class="font-weight-bold">0</td>
                  </tr>
                  <tr>
                    <td>
                      3 Referral
                      <span class="smaller text-muted ml-2"
                        >5% Referral rewards</span
                      >
                    </td>
                    <td class="font-weight-bold">0</td>
                  </tr>
                </tbody>
              </table>
              <div class="d-sm-flex justify-content-between text-center">
                <p class="small">Total referral rewards payout:</p>
                <p class="small">0.000 TRX / 0.000 MTR</p>
              </div>
              <div class="text-sm-right text-center">
                <nuxt-link
                  to="/partners"
                  class="text-gradient-warning-border text-capitalize"
                >
                  View all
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
