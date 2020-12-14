<template>
  <section class="main">
    <div class="container">
      <div class="row">
        <div class="col-lg-6">
          <statistics icon="messenger" title="Personal statistics">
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
                    <td>1900 MTR</td>
                  </tr>
                  <tr>
                    <td class="text-uppercase">{{ $t("dashboard.income") }}</td>
                    <td>
                      <span class="text-gradient-warning">
                        12.4 TRX {{ $t("dashboard.per_day") }}
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td class="text-uppercase">
                      {{ $t("dashboard.withdrawn") }}
                    </td>
                    <td>1187.4 TRX / 5700 MTR</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </statistics>
        </div>
        <div class="col-lg-6">
          <statistics icon="messenger" title="Partner statistics">
            <div class="table-responsive">
              <table class="table table-statistics">
                <tbody>
                  <tr>
                    <td class="text-uppercase">{{ $t("dashboard.reffer") }}</td>
                    <td>
                      <span class="text-gradient-warning-border">
                        {{ address.slice(0, 6) }}....{{
                          address.slice(-4, address.length)
                        }}
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td class="text-uppercase">{{ $t("dashboard.direct") }}</td>
                    <td>3</td>
                  </tr>
                  <tr>
                    <td class="text-uppercase">{{ $t("dashboard.total") }}</td>
                    <td>4</td>
                  </tr>
                  <tr>
                    <td class="text-uppercase">{{ $t("dashboard.volume") }}</td>
                    <td>300 TRX</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </statistics>
        </div>
        <div class="col-12">
          <statistics icon="download" title="Investment">
            <div class="table-responsive">
              <table class="table table-statistics text-align-center">
                <thead>
                  <tr>
                    <th style="width: 25px"></th>
                    <th scope="col">{{ $t("dashboard.package") }}</th>
                    <th scope="col">%</th>
                    <th scope="col">{{ $t("dashboard.investment") }}</th>
                    <th scope="col">{{ $t("dashboard.date") }}</th>
                    <th scope="col">{{ $t("dashboard.withdrawal") }}</th>
                    <th scope="col">{{ $t("dashboard.date") }}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    v-for="(planet, index) of planets"
                    :key="index"
                    class="text-align-center"
                  >
                    <td style="width: 25px"></td>
                    <td>
                      <div class="square-block mt-0">
                        <img
                          :src="require(`~/assets/images/${planet.img}.png`)"
                          alt=""
                          class="square-img"
                          :class="planet.planetClass"
                        />
                      </div>
                    </td>
                    <td class="font-weight-bold">
                      {{ planet.percent }}
                    </td>
                    <td class="text-uppercase">
                      {{ planet.investment }}
                    </td>
                    <td>
                      {{ planet.firstDate }}
                    </td>
                    <td>
                      {{ planet.withdrawal }}
                    </td>
                    <td>
                      {{ planet.lastDate }}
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
import pluton from "@/assets/images/pluton.png";
import earth from "@/assets/images/earth.png";
import neptun from "@/assets/images/neptun.png";

export default {
  components: {
    Statistics,
  },
  computed: {
    ...mapGetters({
      address: "auth/address",
    }),
  },
  data() {
    return {
      planets: [
        {
          img: "mars",
          investment: "20 MTR",
          percent: "2",
          firstDate: "28/10/2020",
          withdrawal: "0 TRX / 0 MTR",
          lastDate: "02/12/2020",
          planetClass: "",
        },
        {
          img: "earth",
          investment: "20 MTR",
          percent: "4",
          firstDate: "28/10/2020",
          withdrawal: "0 TRX / 0 MTR",
          lastDate: "02/12/2020",
          planetClass: "ovaled",
        },
        {
          img: "pluton",
          investment: "20 MTR",
          percent: "3.5",
          firstDate: "28/10/2020",
          withdrawal: "0 TRX / 0 MTR",
          lastDate: "02/12/2020",
          planetClass: "",
        },
      ],
    };
  },
};
</script>
