<template>
  <section class="main animate__animated animate__fadeInUp">
    <div class="container">
      <div class="row">
        <div class="col-lg-6">
          <statistics
            icon="messenger"
            :title="$t('dashboard.title_statistics')"
          >
            <div class="table-responsive">
              <table class="table table-statistics">
                <tbody>
                  <tr>
                    <td class="text-uppercase">
                      {{ $t("dashboard.address") }}
                    </td>
                    <td>
                      <span class="text-gradient-warning-border">
                        {{ address.slice(0, 6) }}....{{
                          address.slice(-4, address.length)
                        }}
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td class="text-uppercase">
                      {{ $t("dashboard.invested") }}
                    </td>
                    <td>{{ player.totalInvested }} MTR</td>
                  </tr>
                  <tr>
                    <td class="text-uppercase">{{ $t("dashboard.income") }}</td>
                    <td>
                      <span class="text-gradient-warning">
                        {{ income }} MTR {{ $t("dashboard.per_day") }}
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td class="text-uppercase">
                      {{ $t("dashboard.withdrawn") }}
                    </td>
                    <td>{{ player.withdrawn }} MTR</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </statistics>
        </div>
        <div class="col-lg-6">
          <statistics icon="messenger" :title="$t('dashboard.title_reffer')">
            <div class="table-responsive">
              <table class="table table-statistics">
                <tbody>
                  <tr>
                    <td class="text-uppercase">{{ $t("dashboard.reffer") }}</td>
                    <td>
                      <span class="text-gradient-warning-border">
                        {{ player.referrer.slice(0, 6) }}....{{
                          player.referrer.slice(-4, address.length)
                        }}
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td class="text-uppercase">{{ $t("dashboard.direct") }}</td>
                    <td>{{ player.directPartners }}</td>
                  </tr>
                  <tr>
                    <td class="text-uppercase">{{ $t("dashboard.total") }}</td>
                    <td>{{ player.totalTeamPartners }}</td>
                  </tr>
                  <tr>
                    <td class="text-uppercase">{{ $t("dashboard.volume") }}</td>
                    <td>{{ player.volumeOfDirects }} MTR</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </statistics>
        </div>
        <div class="col-12">
          <statistics icon="download" :title="$t('dashboard.title_investment')">
            <div class="table-responsive">
              <table class="table table-statistics text-align-center">
                <thead>
                  <tr>
                    <th style="width: 25px"></th>
                    <th scope="col">{{ $t("dashboard.package") }}</th>
                    <th scope="col">{{ $t("dashboard.roi") }}</th>
                    <th scope="col">{{ $t("dashboard.investment") }}</th>
                    <th scope="col">{{ $t("dashboard.date") }}</th>
                    <th scope="col">{{ $t("dashboard.withdrawal") }}</th>
                    <th scope="col"></th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    v-for="(deposit, index) of player.deposits"
                    :key="index"
                    class="text-align-center"
                  >
                    <td style="width: 25px"></td>
                    <td>
                      <div class="square-block mt-0">
                        <img
                          :src="
                            require(`~/assets/images/${planets[index].img}.png`)
                          "
                          alt=""
                          class="square-img"
                          :class="planets[index].planetClass"
                        />
                      </div>
                    </td>
                    <td class="font-weight-bold">{{ deposit.roi / 100 }} %</td>
                    <td class="text-uppercase">
                      {{ planets[index].investment }} MTR
                    </td>
                    <td>
                      {{ planets[index].firstDate }}
                    </td>
                    <td>
                      {{
                        (planets[index].percent * planets[index].investment) /
                        100
                      }}
                      %
                    </td>
                    <td>
                      {{ planets[index].lastDate }}
                    </td>
                  </tr>
                </tbody>
              </table>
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
      player: "auth/player",
    }),
    income() {
      return this.player.deposits
        .map(({ roi, amount }) => (roi * amount) / 100)
        .reduce((n, t) => n + t, 0);
    },
  },
  watch: {
    address(to) {
      if (to) {
        this.loadPlayer(to);
      }
    },
  },
  mounted() {
    if (this.address) {
      this.loadPlayer(this.address);
    }
  },
  methods: {
    ...mapActions({
      loadPlayer: "auth/loadPlayer",
    }),
    sum(x, y) {
      return x + y;
    },
  },
  data() {
    return {
      planets: [
        {
          img: "mars",
          investment: 20,
          percent: 2,
          firstDate: "28/10/2020",
          lastDate: "02/12/2020",
          planetClass: "",
        },
        {
          img: "earth",
          investment: 20,
          percent: 4,
          firstDate: "28/10/2020",
          lastDate: "02/12/2020",
          planetClass: "ovaled",
        },
        {
          img: "pluton",
          investment: 20,
          percent: 3.5,
          firstDate: "28/10/2020",
          lastDate: "02/12/2020",
          planetClass: "",
        },
      ],
    };
  },
};
</script>
