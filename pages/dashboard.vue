<template>
  <section class="main">
    <div class="container">
      <div class="row">
        <div class="col-lg-6">
          <statistics icon="messenger" title="Personal statistics">
            <table class="table table-statistics">
              <tbody>
                <tr>
                  <td class="text-uppercase">Address</td>
                  <td>
                    <span class="text-gradient-warning-border">
                      TPWsdW....Pw7o
                    </span>
                  </td>
                </tr>
                <tr>
                  <td class="text-uppercase">
                    invested
                  </td>
                  <td>
                      1900 TRX
                  </td>
                </tr>
                <tr>
                  <td class="text-uppercase">Passive income</td>
                  <td>
                    <span class="text-gradient-warning">
                      12.4 TRX per day
                    </span>
                  </td>
                </tr>
                <tr>
                  <td class="text-uppercase">Withdrawn</td>
                  <td>1187.4 TRX / 5700 TRX</td>
                </tr>
              </tbody>
            </table>
          </statistics>
        </div>
        <div class="col-lg-6">
          <statistics icon="messenger" title="Partner statistics">
             <table class="table table-statistics">
              <tbody>
                <tr>
                  <td class="text-uppercase">
                    reffer
                  </td>
                  <td>
                    <span class="text-gradient-warning-border">
                      TPWsdW....Pw7o
                    </span>
                  </td>
                </tr>
                <tr>
                  <td class="text-uppercase">
                    direct partners
                  </td>
                  <td>
                      3
                  </td>
                </tr>
                <tr>
                  <td class="text-uppercase">
                    Total team
                  </td>
                  <td>
                    4
                  </td>
                </tr>
                <tr>
                  <td class="text-uppercase">
                    volume of directs
                  </td>
                  <td>300 TRX</td>
                </tr>
              </tbody>
            </table>
          </statistics>
        </div>
        <div class="col-12">
          <statistics icon="download" title="Investment">
            <div class="table-responsive">
              <table class="table table-statistics text-align-center">
                <thead>
                  <tr>
                    <td class="w-25"></td>
                    <th scope="col">Package</th>
                    <th scope="col">%</th>
                    <th scope="col">Investment</th>
                    <th scope="col">date</th>
                    <th scope="col">Withdrawal</th>
                    <th scope="col">date</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(planet, index) of planets" :key="index" class="text-align-center">
                    <td class="w-25"></td>
                    <td>
                      <div class="square-block  mt-0">
                        <img :src="require(`~/assets/images/${planet.img}.png`)" alt="" class="square-img" :class="planet.planetClass"/>
                      </div>
                    </td>
                    <td class="font-weight-bold">{{ planet.percent }}</td>
                    <td class="text-uppercase">
                      {{planet.title}}
                    </td>
                    <td>
                      28/10/2020
                    </td>
                    <td> 0 TRX</td>
                    <td>28/10/2020</td>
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
  import pluton from '@/assets/images/pluton.png';
  import earth from '@/assets/images/earth.png';
  import neptun from '@/assets/images/neptun.png';

export default {
  components: {
    Statistics,
  },
  data() {
    return {
      planets: [
          {
            img: 'neptun',
            title: 'GALLIFREY',
            percent: '8.7',
            planetClass: 'ovaled',
          },
          {
            img: 'pluton',
            title: 'KRYPTON',
            percent: '7.7',
            planetClass: '',
          },
          {
            img: 'earth',
            title: 'TERRA PRIME',
            percent: '7.7',
            planetClass: 'ovaled',
          }
        ],
    };
  },
};
</script>
