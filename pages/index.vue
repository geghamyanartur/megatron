<template>
  <section>
    <section class="top-block-section">
      <div class="container">
        <div class="text-center">
          <h1 class="top-block-title animate__animated animate__fadeInUp">
            Get <span class="text-gradient-warning"> 2% - 4% </span> per day!
          </h1>
          <p class="top-block-text animate__animated animate__fadeInUp">
            Decentralized & Secure Smart Contract Fund.
          </p>
          <!-- <button
            class="btn btn-danger-second btn-lg rounded text-uppercase font-helvetica-book"
          >
            Invest Now!
          </button> -->
        </div>
        <div class="top-block">
          <div class="top-block-content">
            <div class="mt-5 order-1 animate__animated animate__fadeInUp">
              <p class="top-block-border-title">Total invested</p>
              <div class="top-block-border first">1 219 689 219 MTR</div>
            </div>
            <div
              class="mt-lg-0 order-2 mt-5 animate__animated animate__fadeInUp"
            >
              <p class="top-block-border-title">Total users</p>
              <div class="top-block-border third">2 389 289 382</div>
            </div>
          </div>
          <div class="top-block-content">
            <div
              class="mt-lg-0 px-0 px-lg-auto order-lg-1 order-2 mt-5 animate__animated animate__fadeInUp"
            >
              <p class="top-block-border-title">Until Reward Distribution</p>
              <div class="top-block-border second">
                <div class="top-block-border second-body">
                  <p class="time-item">{{ hours }}</p>
                  <p class="time-item">:</p>
                  <p class="time-item">{{ minutes }}</p>
                  <p class="time-item">:</p>
                  <p class="time-item">{{ seconds }}</p>
                </div>
                <div
                  class="top-block-border second-footer text-gradient-warning"
                >
                  Hours Mins Secs
                </div>
              </div>
              <!-- <div class="top-block-border second">Hours Mins Secs</div> -->
            </div>
            <div
              class="mt-lg-4 px-0 px-lg-auto mt-5 order-lg-2 order-1 animate__animated animate__fadeInUp"
            >
              <p class="top-block-border-title">Total WITHDRAWALS</p>
              <div class="top-block-border fourth">
                7 689 219 TRX <br />
                7 689 219 MTR
                <!-- <div class="total-wtd">7 689 219 TRX</div> -->
                <!-- <div class="total-wtd">7 689 219 MTR</div> -->
              </div>
            </div>
          </div>
          <img
            src="~/assets/images/planet.png"
            class="top-block-background animate__animated animate__fadeIn d-lg-block"
            alt=""
          />
        </div>
      </div>
    </section>

    <section class="planet-block">
      <div class="container">
        <div class="row">
          <div class="col-12">
            <h3 class="title mb-5">investment packs</h3>
            <div class="text-center">
              <button
                class="btn btn-danger-second btn-lg rounded text-uppercase font-helvetica-book"
              >
                Invest Now!
              </button>
            </div>
          </div>
          <div
            v-for="(planet, index) of planets"
            :key="index"
            class="col-sm-10 mx-auto"
          >
            <planets
              :profit="planet.profit"
              :shadow="planet.shadow"
              :img="planet.img"
              :title="planet.title"
              :percent="planet.percent"
              :btn-class="planet.btnClass"
              :planetClass="planet.planetClass"
              :total-staked="planet.totalStaked"
              :pool-supply="planet.poolSupply"
              :mining-block="planet.miningBlock"
              :token-balance="planet.tokenBalance"
              :rewards="planet.rewards"
              :is-overlay-active="planet.isOverlayActive"
              :btn-name="planet.btnName"
              :class="index > 1 && !isAllVisible ? 'd-none d-lg-block' : ''"
              :days="planet.days"
              :total-percent="planet.totalPercent"
              :trx-percent="planet.trxPercent"
              :mtr-percent="planet.mtrPercent"
              :invest="planet.invest"
              :balance="planet.balance"
              :from-mtr="planet.fromMtr"
              :to-mtr="planet.toMtr"
            />
          </div>
        </div>
        <div class="d-block d-md-none text-center mt-2">
          <button
            class="btn mt-5"
            @click="isAllVisible = true"
            :class="{ 'd-none': isAllVisible }"
          >
            VIEW ALL
          </button>
        </div>
      </div>
    </section>
    <section class="hero-block">
      <div class="container">
        <div class="row">
          <div class="col-md-10 col-md-8 col-xl-7 m-auto">
            <div class="circled-tron">
              <div class="card px-md-3">
                <div class="card-body text-center px-md-5">
                  <img
                    src="~/assets/images/circled-tron.png"
                    class="circled-tron-img"
                    alt=""
                  />
                  <h4 class="hero-block-title">MY INVESTMENTS</h4>
                  <div class="hero-block-text-content">
                    <p>My total investment:</p>
                    <p>000.0 MTR</p>
                  </div>
                  <div class="hero-block-text-content mb-md-5">
                    <p>Total dividends so far:</p>
                    <p>000.0 MTR</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-12">
            <div class="card">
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
                    <h5 class="title">Safe and reliable project</h5>
                    <p class="small">
                      MegaTron runs automatically on the blockchain and its
                      smart contract is uploaded to the TRON blockchain. No one
                      is able to edit or delete the smart contract, nor
                      influence its autonomous operation. The dividends are also
                      automatically paid through the smart contract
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
                    <h5 class="title">Dividend distribute</h5>
                    <p class="small">
                      MegaTron smart contract generates 3.7-6.7% dividends per
                      day based on your investment and distribute your dividends
                      to your balance. For example, if you invest in the 4.7%
                      plan, then you will get over 100% of your first deposit in
                      21 days. The dividends generate every second and you can
                      withdraw or reinvest your dividends each second. When you
                      reinvest, the total investment would increase and you will
                      get more dividends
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
                    <h5 class="title">Referral program</h5>
                    <p class="small">
                      MegaTron smart contract set 3 tiers of referral rewards,
                      which are 5%, 2%, and 0.5% respectively. Moreover, the
                      invitee can also get 0.5% of his/her own investment as
                      rewards. The referral rewards are distributed to your
                      balance automatically and you can withdraw at anytime
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <transformer />

    <faq-section />

    <div class="modal" :class="{ open: !!message }" tabindex="-1" role="dialog">
      <div class="modal-dialog modal-dialog-centered" role="document">
        <div class="modal-content">
          <div class="modal-body">
            <h5 class="mt-3">{{ messageTitle }}</h5>
            <p v-html="messageBody">
              {{ messageBody }}
              <br />
              <a
                v-if="txid"
                :href="`https://tronscan.org/#/transaction/${txid}`"
                target="_blank"
                rel="noopener norefferer"
              >
                TxId: {{ txid.substr(0, 10) }}...
              </a>
            </p>
          </div>
          <div v-if="messageCloseable" class="modal-footer">
            <button
              type="button"
              class="btn btn-secondary"
              @click="
                message = null;
                txid = null;
              "
            >
              OK
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script>
import { mapGetters, mapActions } from "vuex";
import ICountUp from "vue-countup-v2";
import mars from "@/assets/images/mars.png";
import pluton from "@/assets/images/pluton.png";
import earth from "@/assets/images/earth.png";
import venera from "@/assets/images/venera.png";
import neptun from "@/assets/images/neptun.png";
import GlobalStats from "~/components/GlobalStats";
import Countdown from "~/components/Countdown";
import Planets from "~/components/Planets";

import FaqSection from "@/components/FaqSection";
import Transformer from "@/components/Transformer";

const MINUTE = 60;
const HOUR = MINUTE * 60;
const DAY = HOUR * 24;

const MESSAGES = {
  NO_TRONWEB: {
    title: "Please install Tron Wallet",
    body:
      '<a href="https://www.tronlink.org/" target="_blank">www.tronlink.org</a>',
    closeable: true,
  },
  NO_CONNECTION: {
    title: "Please activate Tron Wallet",
    body: "",
    closeable: true,
  },
  WRONG_NETWORK: {
    title: "Please Switch to supported network",
    body: "",
    closeable: true,
  },
  CONFIRM: {
    title: "Please confirm the poped up transaction",
    body: "",
    closeable: false,
  },
  WAIT: {
    title: "Please wait...",
    body: "Waiting for the transaction confirmation",
    closeable: false,
  },
  CANCELLED: {
    title: "Ooops...",
    body: "Transaction has been cancelled",
    closeable: true,
  },
  INVESTED: {
    title: "Congrats!",
    body: "You've successfully joined",
    closeable: true,
  },
  WITHDRAWN: {
    title: "Congrats!",
    body: "You've successfully claimed your income!",
    closeable: true,
  },
};

export default {
  components: {
    GlobalStats,
    Countdown,
    ICountUp,
    Planets,
    FaqSection,
    Transformer,
  },
  data() {
    return {
      isAllVisible: false,
      planets: [
        {
          shadow: "shadow-warning",
          img: mars,
          title: "SOLARIS",
          percent: "2",
          btnClass: "btn-warning",
          planetClass: "",
          totalStaked: ((1 * this.toStake) / 24).toFixed(2),
          poolSupply: (1 * this.toStake).toFixed(2),
          miningBlock: (1 * 10 * this.toStake).toFixed(0),
          tokenBalance: ((1 * this.toStake) / 24).toFixed(2),
          rewards: (1 * this.toStake).toFixed(2),
          isOverlayActive: true,
          btnName: "Open Soon",
          profit: 2,
          days: 300,
          totalPercent: 600,
          trxPercent: 1,
          mtrPercent: 1,
          invest: 10,
          balance: 25000,
          fromMtr: "MTR –",
          toMtr: "MTR",

        },
        {
          shadow: "shadow-primary",
          img: venera,
          title: "Caprica",
          percent: "2.5",
          btnClass: "btn-primary",
          planetClass: "ovaled",
          totalStaked: ((1 * this.toStake) / 24).toFixed(2),
          poolSupply: (1 * this.toStake).toFixed(2),
          miningBlock: (1 * 10 * this.toStake).toFixed(0),
          tokenBalance: ((1 * this.toStake) / 24).toFixed(2),
          rewards: (1 * this.toStake).toFixed(2),
          isOverlayActive: false,
          btnName: "Approve",
          profit: 2.5,
          days: 300,
          totalPercent: 750,
          trxPercent: 1.25,
          mtrPercent: 1.25,
          invest: 50000,
          balance: 250000,
          fromMtr: "MTR –",
          toMtr: "MTR",
        },
        {
          shadow: "shadow-slate",
          img: neptun,
          title: "GALLIFREY",
          percent: "3",
          btnClass: "btn-slate",
          planetClass: "ovaled",
          poolSupply: (1 * this.toStake).toFixed(2),
          miningBlock: (1 * 10 * this.toStake).toFixed(0),
          tokenBalance: ((1 * this.toStake) / 24).toFixed(2),
          rewards: (1 * this.toStake).toFixed(2),
          isOverlayActive: true,
          btnName: "Open Soon",
          profit: 3,
          days: 300,
          totalPercent: 900,
          trxPercent: 1.5,
          mtrPercent: 1.5,
          invest: 500000,
          balance: 1000000,
          fromMtr: "MTR –",
          toMtr: "MTR",

        },
        {
          shadow: "shadow-danger",
          img: pluton,
          title: "KRYPTON",
          percent: "3.5",
          btnClass: "btn-danger",
          planetClass: "",
           totalStaked: ((1 * this.toStake) / 24).toFixed(2),
          poolSupply: (1 * this.toStake).toFixed(2),
          miningBlock: (1 * 10 * this.toStake).toFixed(0),
          tokenBalance: ((1 * this.toStake) / 24).toFixed(2),
          rewards: (1 * this.toStake).toFixed(2),
          isOverlayActive: true,
          btnName: "Open Soon",
          profit: 3.5,
          days: 300,
          totalPercent: 1050,
          trxPercent: 1.75,
          mtrPercent: 1.75,
          invest: 1500000,
          balance: 3000000,
          fromMtr: "MTR –",
          toMtr: "MTR",

        },
        {
          shadow: "shadow-info",
          img: earth,
          title: "TERRA PRIME",
          percent: "4",
          btnClass: "btn-info",
          planetClass: "ovaled",
          totalStaked: ((1 * this.toStake) / 24).toFixed(2),
          poolSupply: (1 * this.toStake).toFixed(2),
          miningBlock: (1 * 10 * this.toStake).toFixed(0),
          tokenBalance: ((1 * this.toStake) / 24).toFixed(2),
          rewards: (1 * this.toStake).toFixed(2),
          isOverlayActive: true,
          btnName: "Open Soon",
          profit: 4,
          days: 300,
          totalPercent: 1200,
          trxPercent: 2,
          mtrPercent: 2,
          invest: 5000000,
          balance: "",
          fromMtr: "MTR",
          toMtr: "plus above MTR",

        },
      ],
      amount: 2000,
      message: null,
      txid: null,
      nextRound: null,
      roundId: 0,
      referrer: "TAKAT24Bgi9pczxPkPXLnmrtQNcB2yEakW",
      time: Math.floor(
        (new Date("Wed Dec 04 2020 02:00:00 UTC").getTime() - Date.now()) / 1000
      ),
    };
  },

  computed: {
    ...mapGetters({
      address: "auth/address",
      isConnected: "auth/isConnected",
      player: "auth/player",
    }),
    messageTitle() {
      return MESSAGES[this.message]?.title;
    },
    messageBody() {
      return MESSAGES[this.message]?.body;
    },
    messageCloseable() {
      return MESSAGES[this.message]?.closeable;
    },
    days() {
      return Math.floor(this.time / DAY);
    },
    hours() {
      let res = Math.floor(this.time / HOUR);
      res -= this.days * 24;
      return res;
    },
    minutes() {
      let res = Math.floor(this.time / 60) - this.hours * 60;
      res -= this.days * 24 * 60;
      return res;
    },
    seconds() {
      let res = this.time - this.minutes * 60 - this.hours * HOUR;
      res -= this.days * DAY;
      return res;
    },
  },
  watch: {
    address(to) {
      if (to) {
        this.loadPlayer(to);
      }
    },
    initialTime(to) {
      this.time = to;
    },
  },
  async mounted() {
    setInterval(() => {
      this.time -= 1;
    }, 1000);
    this.referrer =
      this.player?.referrer ||
      (await this.$localForage.getItem("r")) ||
      this.referrer;
    try {
      await this.login().catch(console.error);
      if (this.address) {
        this.loadPlayer(this.address);
      }
      await this.loadStats().catch(console.error);
      await this.loadNextRound().catch(console.error);
    } catch (err) {
      console.error(err);
    }
    this.$contracts
      .cyberTron()
      .InvestmentEvent()
      .watch((err, event) => {
        if (err) {
          return console.error('Error with "method" event:', err);
        }
        this.loadStats();
        if (event) {
          const { result } = event;
          if (
            this.$tronWeb().address.fromHex(result._playerAddress) ===
            this.address
          ) {
            this.message = "INVESTED";
            this.loadPlayer(this.address);
          }
        }
      });
    this.$contracts
      .cyberTron()
      .WithdrawEvent()
      .watch((err, event) => {
        if (err) {
          return console.error('Error with "method" event:', err);
        }
        this.loadStats();
        if (event) {
          const { result } = event;
          if (
            this.$tronWeb().address.fromHex(result._playerAddress) ===
            this.address
          ) {
            this.message = "WITHDRAWN";
            this.loadPlayer(this.address);
          }
        }
      });
  },
  methods: {
    ...mapActions({
      login: "auth/login",
      loadPlayer: "auth/loadPlayer",
      loadStats: "stats/load",
    }),
    async loadNextRound() {
      this.roundId = await this.$contracts.cyberTron().roundID().call({
        from: "TJQFcT7Wn4nwCp3fFqWij2brBARwGTGSuG",
      });
      this.nextRound = await this.$contracts
        .cyberTron()
        .round(this.roundId)
        .call({
          from: "TJQFcT7Wn4nwCp3fFqWij2brBARwGTGSuG",
        })
        .then((r) => {
          return {
            startTime: parseInt(r.startTime._hex),
            endTime: parseInt(r.endTime._hex),
            pool: this.$tronWeb().fromSun(parseInt(r.pool._hex), "trx"),
            ended: r.ended,
          };
        });
    },
    async handleDepositSubmit() {
      if (!this.isConnected) {
        this.message = "NO_CONNECTION";
        return;
      }
      if (!this.$contracts.cyberTron()) {
        this.message = "WRONG_NETWORK";
        return;
      }
      if (!this.address) {
        this.message = "NO_TRONWEB";
        return;
      }
      this.message = "CONFIRM";
      try {
        const referrer =
          (await this.$localForage.getItem("r")) ||
          (await this.$contracts.cyberTron().owner().call({
            from: "TJQFcT7Wn4nwCp3fFqWij2brBARwGTGSuG",
          }));
        this.txid = await this.$contracts
          .cyberTron()
          .playGame(referrer)
          .send({
            callValue: this.$tronWeb().toSun(this.amount, "trx"),
            address: this.address,
          });
        this.message = "WAIT";
      } catch (err) {
        console.error(err);
        this.message = "CANCELLED";
      }
    },
    async handleWithdrawSubmit() {
      try {
        this.message = "CONFIRM";
        this.txid = await this.$contracts.cyberTron().withdrawIncome().send({
          address: this.address,
        });
        this.message = "WAIT";
      } catch (err) {
        this.message = "CANCELLED";
        console.error(err);
      }
    },
    selectCode() {
      /* Select the text field */
      this.$refs.refId.select();
      this.$refs.refId.setSelectionRange(0, 99999); /* For mobile devices */
    },
    copyCode() {
      this.selectCode();
      /* Copy the text inside the text field */
      document.execCommand("copy");
    },
  },
};
</script>
<style lang="scss" scoped>
.fade-enter-active,
.fade-leave-active {
  transition: 0.5s;
}

.fade-enter,
.fade-leave-to {
  min-height: 0;
}

.time-item {
  display: inline-block;
  width: calc(20% - 11px);
  text-align: center;
  margin-bottom: 0;
}
.modal {
  display: block;
  visibility: hidden;
  background: transparent;
  background: rgba(0, 0, 0, 0.5);
  color: #222;
  /* transform: scale(0); */
  transition: transform 0.1s;

  &-dialog {
    transform: scaleX(0);
    transition: 0.3s ease;
  }

  &-content {
    border: 0;
    border-radius: 0 15px 0 15px;
  }

  &.open {
    visibility: visible;
    background: rgba(0, 0, 0, 0.5);
    /* transform: scale(1); */

    .modal-dialog {
      transform: scaleX(1);
      transition-delay: 0.3s;
    }
  }
}

.ref-link-input {
  appearance: none;
  border: 0;
  background: transparent;
  color: #fff;
  width: 100%;

  &:hover,
  &:focus {
    border: 0;
    outline: 0;
  }
}

.visible {
  display: block;
}

// .total-wtd {
//   font-size: 30px;
//   @media (min-width: 576px) {
//     font-size: 36px;
//   }
//   line-height: 143%;
// }
</style>
