<template>
  <section class="main mt-lg-n5 animate__animated animate__fadeInUp">
    <div class="container">
      <div class="col-lg-11 p-0 m-auto">
        <div class="row">
          <div class="col-lg-6">
            <statistics
              v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
              class="mr-lg-1 animate__animated animated"
              icon="messenger"
              :title="$t('dashboard.title_statistics')"
            >
              <div class="table-responsive">
                <table class="table table-statistics mb-0">
                  <tbody>
                    <tr>
                      <td class="text-uppercase">
                        {{ $t("dashboard.address") }}
                      </td>
                      <td>
                        <span class="text-gradient-orange-border">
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
                      <td>
                        <i-count-up
                          :delay="1000"
                          :end-val="Number(player.totalInvestment)"
                          :options="{ separator: ',' }"
                        />
                        MTR
                      </td>
                      <!-- {{ player.totalInvestment }}  -->
                    </tr>
                    <tr>
                      <td class="text-uppercase">
                        {{ $t("dashboard.income") }}
                      </td>
                      <td>
                        <span class="text-gradient-orange">
                          <i-count-up
                            :delay="1000"
                            :end-val="Number(player.income)"
                            :options="{ separator: ',' }"
                          />
                          MTR {{ $t("dashboard.per_day") }}
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td class="text-uppercase">
                        {{ $t("dashboard.withdrawn") }}
                      </td>
                      <td>
                        <i-count-up
                          :delay="1000"
                          :end-val="Number(player.withdrawn)"
                          :options="{ separator: ',' }"
                        />
                        <!-- {{ player.withdrawn }}  -->
                        MTR /
                        <i-count-up
                          :delay="1000"
                          :end-val="Number(player.incomeLimit.toFixed(2))"
                          :options="{ separator: ',' }"
                        />
                        <!-- {{ player.incomeLimit.toFixed(2) }}  -->
                        MTR
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </statistics>

            <statistics
              v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
              class="mr-lg-1 animate__animated animated"
              icon="messenger"
              :title="$t('dashboard.title_reffer')"
            >
              <div class="table-responsive">
                <table class="table table-statistics mb-0">
                  <tbody>
                    <tr>
                      <td class="text-uppercase">
                        {{ $t("dashboard.reffer") }}
                      </td>
                      <td>
                        <span class="text-gradient-orange-border">
                          {{ player.referrer.slice(0, 6) }}....{{
                            player.referrer.slice(-4, address.length)
                          }}
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td class="text-uppercase">
                        {{ $t("dashboard.direct") }}
                      </td>
                      <td>
                        <i-count-up
                          :delay="1000"
                          :end-val="Number(player.directPartners)"
                          :options="{ separator: ',' }"
                        />
                      </td>
                    </tr>
                    <tr>
                      <td class="text-uppercase">
                        {{ $t("dashboard.total") }}
                      </td>
                      <td>
                        <i-count-up
                          :delay="1000"
                          :end-val="Number(player.totalTeamPartners)"
                          :options="{ separator: ',' }"
                        />
                      </td>
                      <!-- {{ player.totalTeamPartners }} -->
                    </tr>
                    <tr>
                      <td class="text-uppercase">
                        {{ $t("dashboard.volume") }}
                      </td>
                      <td>
                        <i-count-up
                          :delay="1000"
                          :end-val="Number(player.volumeOfDirects)"
                          :options="{ separator: ',' }"
                        />
                        MTR
                      </td>
                      <!-- {{ player.volumeOfDirects }} -->
                    </tr>
                  </tbody>
                </table>
              </div>
            </statistics>

            <statistics
              v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
              class="mr-lg-1 animate__animated animated"
              icon="users"
              :title="$t('partners.title_partners')"
            >
              <div class="table-responsive">
                <table class="table table-statistics p-2 mb-0">
                  <thead>
                    <tr>
                      <th scope="col">#</th>
                      <th scope="col">{{ $t("partners.address") }}</th>
                      <th scope="col">{{ $t("partners.invested") }}</th>
                      <th scope="col">{{ $t("partners.joined_at") }}</th>
                    </tr>
                  </thead>
                  <tbody v-if="isPartnersAre">
                    <tr>
                      <td>#1</td>
                      <td>
                        <span
                          class="text-uppercase text-gradient-orange-border"
                        >
                          {{ address.slice(0, 6) }}....{{
                            address.slice(-4, address.length)
                          }}
                        </span>
                      </td>
                      <td class="text-uppercase font-weight-bold">1000 MTR</td>
                      <td class="text-uppercase small">
                        <span class="pr-3"> 28/10/2020, 14:78 </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div v-if="!isPartnersAre" class="text-center">
                <p class="text-center text-uppercase py-4">
                  {{ $t("partners.text") }}
                </p>
              </div>
            </statistics>
          </div>
          <div class="col-lg-6">
            <statistics
              v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
              class="mr-lg-1 animate__animated animated"
              :title="$t('partners.investments')"
            >
              <div class="table-responsive">
                <table class="table table-statistics mb-0">
                  <tbody>
                    <tr
                      v-for="(n, index) in 1"
                      :key="index"
                      class="text-align-center"
                    >
                      <td class="font-weight-bold">#{{ n }}</td>
                      <td class="text-uppercase font-weight-bold text-right">
                        <i-count-up
                          :delay="1000"
                          :end-val="1900"
                          :options="{ separator: ',' }"
                        />
                        mtr
                      </td>
                      <td class="text-uppercase">29/10/2020, 14:78</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </statistics>
            <statistics
              v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
              class="mr-lg-1 animate__animated animated"
              :title="$t('partners.last_withdrawals')"
            >
              <div class="table-responsive">
                <table class="table table-statistics mb-0">
                  <tbody>
                    <tr
                      v-for="(n, index) in 20"
                      :key="index"
                      class="text-align-center"
                    >
                      <td class="font-weight-bold">#{{ n }}</td>
                      <td class="text-uppercase font-weight-bold text-right">
                        <i-count-up
                          :delay="1000"
                          :end-val="1900"
                          :options="{ separator: ',' }"
                        />
                        mtr
                      </td>
                      <td class="text-uppercase">29/10/2020, 14:78</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </statistics>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script>
import player from "~/mixins/player";
import Statistics from "~/components/Statistics";
import ICountUp from "vue-countup-v2";

export default {
  mixins: [player],
  components: {
    Statistics,
    ICountUp,
  },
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
      isPartnersAre: false,
      tooltipText: "copy",
      planets: [
        {
          img: "mars",
          investment: "20 MTR",
          percent: "8.7",
          firstDate: "28/10/2020",
          withdrawal: "0 MTR",
          lastDate: "02/12/2020",
          planetClass: "",
        },
        {
          img: "earth",
          investment: "20 MTR",
          percent: "7.7",
          firstDate: "28/10/2020",
          withdrawal: "0 MTR",
          lastDate: "02/12/2020",
          planetClass: "ovaled",
        },
        {
          img: "pluton",
          investment: "20 MTR",
          percent: "7.7",
          firstDate: "28/10/2020",
          withdrawal: "0 MTR",
          lastDate: "02/12/2020",
          planetClass: "",
        },
      ],
    };
  },
};
</script>
