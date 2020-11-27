<template>
  <div class="card mt-4">
    <div class="card-header">
      CyberTron Statistics
    </div>
    <ul class="list-group list-group-flush">
      <li class="list-group-item">
        Smart Contract:
        <a
          class="float-right"
          :href="`https://tronscan.org/#/contract/${
            $contracts.cyberTron().address
          }`"
          :title="$contracts.cyberTron().address"
          target="_blank"
          >{{ $contracts.cyberTron().address.slice(0, 5) }}...{{
            $contracts.cyberTron().address.slice(-5)
          }}</a
        >
      </li>
      <li class="list-group-item">
        Total Withdrawn:
        <span class="float-right"
          >{{
            Number(stats.totalWithdraw.toFixed(0)).toLocaleString()
          }}
          TRX</span
        >
      </li>
      <li class="list-group-item">
        Daily Reward Pool:
        <nuxt-link class="float-right" to="/dashboard/rewards">
          <i-count-up
            :delay="3000"
            :end-val="Number(stats.rewardPool.toFixed(0))"
          />
          TRX</nuxt-link
        >
      </li>
      <li class="list-group-item">
        Contract Balance:
        <span class="float-right">
          <i-count-up
            :delay="3000"
            :end-val="Number(stats.totalBalance.toFixed(0))"
          />
          TRX</span
        >
      </li>
    </ul>
  </div>
</template>

<script>
import { mapGetters } from 'vuex';
import ICountUp from 'vue-countup-v2';

export default {
  components: {
    ICountUp,
  },
  computed: {
    ...mapGetters({
      stats: 'stats/data',
    }),
  },
};
</script>
