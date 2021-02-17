<template>
  <section class="main animate__animated animate__fadeInUp">
    <div class="container">
      <div class="col-lg-11 p-0 m-auto">
        <div class="row">
          <div class="col-lg-6">
            <statistics
              class="animate__animated animated"
              v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
              icon="add-user"
              :title="$t('partners.title_ref')"
            >
              <div class="text-center p-4 small">
                <u v-if="player">
                  {{ player.referrer }}
                </u>
                <button
                  v-else
                  class="btn btn-danger-second px-4 py-2 rounded font-weight-bold mt-lg-0 mt-2 text-nowrap"
                  type="button"
                  @click="$nuxt.$emit('openPopup')"
                >
                  {{ $t("unlock_wallet") }}
                </button>
              </div>
            </statistics>

            <statistics
              v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
              class="animate__animated animated"
              icon="ticket"
              :title="$t('partners.title_link')"
            >
              <copy-link/>
            </statistics>

            <statistics
              v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
              class="animate__animated animated"
              icon="users"
              :title="$t('partners.title_partners')"
            >
              <div class="table-responsive">
                <table class="table p-2">
                  <tbody v-if="!refs.length" class="text-center">
                    <p class="mb-0 mt-3 text-uppercase">
                      {{ $t("partners.text") }}
                    </p>
                  </tbody>
                  <tbody v-else>
                    <tr>
                      <td>
                        <span class="pl-3"> # </span>
                      </td>
                      <td>
                        <span
                          class="text-uppercase text-gradient-orange-border"
                        >
                          {{ $t("partners.address") }}
                        </span>
                      </td>
                      <td class="text-uppercase font-weight-bold">
                        {{ $t("partners.amount") }}
                      </td>
                      <td class="text-uppercase small"></td>
                    </tr>
                    <tr v-for="(ref, index) of refs" :key="ref.id">
                      <td>
                        <span class="pl-3"> {{ index + 1 }} </span>
                      </td>
                      <td>
                        <span
                          class="text-uppercase text-gradient-orange-border"
                        >
                          {{ ref.investor.slice(0, 5) }}
                          ...
                          {{ ref.investor.slice(-5) }}
                        </span>
                      </td>
                      <td class="text-uppercase font-weight-bold">
                        {{ $tronWeb().fromSun(ref.amount) }}
                      </td>
                      <td class="text-uppercase small">
                        <span class="pr-3">{{ $moment(ref.timestamp).format('d/m/Y H:m:s') }}</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </statistics>
          </div>
          <div
            class="col-lg-6"
          >
            <statistics 
              class="animate__animated animated"
              v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
              icon="users" 
              :title="$t('partners.title_team')"
            >
              <div class="table-responsive">
                <table class="table table-statistics text-align-center mb-0">
                  <thead>
                    <tr>
                      <th scope="col">{{ $t("partners.level") }}</th>
                      <th scope="col">{{ $t("partners.count") }}</th>
                      <!-- <th scope="col">{{ $t("partners.amount") }}</th> -->
                    </tr>
                  </thead>
                  <tbody>
                    <tr
                      v-for="(n, index) in 30"
                      :key="index"
                      class="text-align-center"
                    >
                      <td class="font-weight-bold text-center">#{{ n }}</td>
                      <td class="text-uppercase font-weight-bold text-center">
                        <i-count-up
                          :delay="1000"
                          :end-val="player.teamPartners[n - 1]"
                          :options="{ separator: ',' }"
                        />
                      </td>
                      <!-- <td class="text-uppercase text-center">
                        <i-count-up
                          :delay="1000"
                          :end-val="0"
                          :options="{ separator: ',' }"
                        />
                        mtr
                      </td> -->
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
import { mapGetters } from "vuex";
import player from "~/mixins/player";

export default {
  mixins: [player],

  computed: {
    ...mapGetters({
      refs: "auth/refs",
    }),
  },
};
</script>
