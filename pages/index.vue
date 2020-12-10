<template>
  <section>
    <section class="top-block-section">
      <div class="container">
        <div class="text-center">
          <h1 class="top-block-title animate__animated animate__fadeInUp">
            Get <span class="text-gradient-warning"> 5.7% - 9.7% </span> per
            day!
          </h1>
          <p class="top-block-text animate__animated animate__fadeInUp">
            Decentralized & Secure Smart Contract Fund.
          </p>
          <button
            class="btn btn-danger-second btn-lg rounded text-uppercase font-helvetica-book"
          >
            Invest Now!
          </button>
        </div>
        <div class="top-block">
          <div class="top-block-content">
            <div
              class="mt-5 order-1 top-block-margin animate__animated animate__fadeInUp"
            >
              <p class="top-block-border-title">Total invested</p>
              <div class="top-block-border first">1 219 689 219 TRX</div>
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
              class="mt-lg-0 col order-lg-1 order-2 top-block-margin mt-5 animate__animated animate__fadeInUp"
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
              class="mt-lg-4 mt-5 col order-lg-2 order-1 animate__animated animate__fadeInUp"
            >
              <p class="top-block-border-title">Total WITHDRAWALS</p>
              <div class="top-block-border fourth">7 689 219 TRX</div>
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
            <h3 class="title">investment packs</h3>
          </div>
          <div
            v-for="(planet, index) of planets"
            :key="index"
            class="col-sm-10 mx-auto"
          >
            <planets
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
                    <p>000.0TRX</p>
                  </div>
                  <div class="hero-block-text-content mb-md-5">
                    <p>Total dividents so far:</p>
                    <p>000.0TRX</p>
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
                    <h5 class="title">
                      Safe and reliable project
                    </h5>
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
                    <h5 class="title">
                      Dividend distribute
                    </h5>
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
    <section class="transformer">
      <div class="container">
        <div class="row">
          <div class="col-lg-7 mb-4">
            <div class="card transformer-card transformer-card-first">
              <div class="d-flex">
                <div class="card-header border">
                  <img
                    src="~/assets/images/icon/bookmark.svg"
                    class="image-content-img"
                    alt=""
                  />
                </div>
                <div class="card-header border text-uppercase w-100">
                  Dividents
                </div>
              </div>
              <div class="card-body">
                <div class="mb-4 d-flex justify-content-between">
                  <span>Referral rewards:</span>
                  <span>000.0 TRX</span>
                </div>
                <div class="d-flex justify-content-between">
                  <span>Withdrawable:</span>
                  <span>0.000000 TRX</span>
                </div>
                <p class="text-muted smaller">Referral rewards included</p>
                <div class="d-lg-flex align-items-center text-center mt-5">
                  <span class="text-muted smaller pr-2"
                    >You should have 1-2 TRX for the transaction fee</span
                  >
                  <button
                    class="btn btn-danger-second text-uppercase mt-4 mb-sm-4 btn-sm ml-auto"
                  >
                    Withdraw
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div class="col-lg-7">
            <div class="card transformer-card">
              <div class="d-flex">
                <div class="card-header border">
                  <img
                    src="~/assets/images/icon/user.svg"
                    class="image-content-img"
                    alt=""
                  />
                </div>
                <div class="card-header border text-uppercase w-100">
                  Referral program
                </div>
              </div>
              <div
                class="card-header rounded-0 border-bottom d-flex justify-content-between"
              >
                <p class="mb-0 small">Your referral link:</p>
                <p class="mb-0 small"><u>TAKAT...yEakW</u></p>
              </div>
              <div class="card-body">
                <table class="table mb-4">
                  <tbody>
                    <tr>
                      <td class="">
                        1 Referral
                        <span class="smaller text-muted ml-2"
                          >5% Referral rewards</span
                        >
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
                <div class="d-flex justify-content-between flex-sm-row total-ref">
                  <p>Total referral rewards payout:</p>
                  <p>000.0 TRX</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="faq">
      <div class="container">
        <div class="row">
          <div class="col-lg-6">
            <div>
              <h2 class="text-gradient-secondary font-helvetica-bold">
                Have a Question?
              </h2>
            </div>
            <div>
              <h2 class="text-gradient-warning font-helvetica-bold mb-4">
                Look Here!
              </h2>
            </div>
            <form action="" class="position-relative">
              <input
                type="text"
                class="form-control-secondary bg-dark"
                placeholder="Note"
              />
              <div class="search-block">
                <img src="~/assets/images/icon/search.svg" alt="search" />
                <!-- <span>Note</span> -->
              </div>
            </form>
            <img
              src="~/assets/images/megatron.png"
              alt=""
              class="w-100 mt-4 mb-5"
            />
          </div>
          <div class="col-lg-6">
            <div class="accordion-faq">
              <h2 class="text-gradient-secondary faq-title text-uppercase">
                Faq
              </h2>
              <div id="accordion" class="accordion">
                <div
                  v-for="(item, index) in accordion"
                  :key="index"
                  class="accordion-item"
                  :class="{
                    active: item.isVisible,
                    'border-bottom': index != Object.keys(accordion).length - 1,
                  }"
                >
                  <div id="headingOne" class="accordion-heading">
                    <button
                      class="btn btn-link accordion-question"
                      data-toggle="collapse"
                      data-target="#collapseOne"
                      aria-expanded="true"
                      aria-controls="collapseOne"
                      @click.prevent="item.isVisible = !item.isVisible"
                    >
                      {{ item.question }}
                      <img
                        src="~/assets/images/icon/angle-down.svg"
                        class="float-right"
                        alt=""
                      />
                    </button>
                  </div>
                  <transition name="fade">
                    <div
                      v-if="item.isVisible"
                      id="collapseOne"
                      aria-labelledby="headingOne"
                      data-parent="#accordion"
                    >
                      <div class="accordion-answer" v-html="item.answer"></div>
                    </div>
                  </transition>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <div class="row d-none">
      <div class="col-12">
        <div class="row align-items-center">
          <div v-if="nextRound && nextRound.endTime" class="col text-center">
            <h2 class="mb-3">Until Reward Distribution:</h2>
            <countdown
              :initial-time="nextRound.endTime - Math.floor(Date.now() / 1000)"
            />
            <nuxt-link class="mt-3 d-block text-white" to="/dashboard/rewards">
              <b>{{ (nextRound.pool / 10).toFixed(0) }}</b> TRX to be
              distributed today
            </nuxt-link>
          </div>
        </div>
      </div>
      <div class="col-12 col-lg-7 col-xl-8 order-2 order-lg-3">
        <div
          v-if="
            !address ||
            !player.totalInvestment ||
            player.incomeLimitLeft ||
            player.totalWithdrawable
          "
          class="card mt-4"
        >
          <div class="card-header">Unclaimed income</div>
          <div class="grid card-body">
            <div class="grid-col">
              <div class="card card-body h-100">
                <b class="card-title">2% Daily Dividend</b>
                <span>
                  <i-count-up
                    :delay="3000"
                    :end-val="Number(player.dailyIncome.toFixed(0))"
                  />
                  TRX</span
                >
              </div>
            </div>
            <div class="grid-col">
              <div class="card card-body h-100">
                <b class="card-title">Direct Referral Income</b>
                <span>
                  <i-count-up
                    :delay="3000"
                    :end-val="Number(player.directReferralIncome.toFixed(0))"
                  />
                  TRX</span
                >
              </div>
            </div>
            <div class="grid-col">
              <div class="card card-body h-100">
                <b class="card-title">Level Matching Bonus</b>
                <span>
                  <i-count-up
                    :delay="3000"
                    :end-val="Number(player.roiReferralIncome.toFixed(0))"
                  />
                  TRX</span
                >
              </div>
            </div>
            <div class="grid-col">
              <div class="card card-body h-100">
                <b class="card-title">Top Investor Reward</b>
                <span>
                  <i-count-up
                    :delay="3000"
                    :end-val="Number(player.investorPoolIncome.toFixed(0))"
                  />
                  TRX</span
                >
              </div>
            </div>
            <div class="grid-col">
              <div class="card card-body h-100">
                <b class="card-title">Top Sponsor Reward</b>
                <span>
                  <i-count-up
                    :delay="3000"
                    :end-val="Number(player.sponsorPoolIncome.toFixed(0))"
                  />
                  TRX</span
                >
              </div>
            </div>
            <div class="grid-col">
              <div class="card card-body h-100">
                <b class="card-title">Super Bonus</b>
                <span>
                  <i-count-up
                    :delay="3000"
                    :end-val="Number(player.superIncome.toFixed(0))"
                  />
                  TRX</span
                >
              </div>
            </div>
          </div>
          <div class="row">
            <div v-if="player.totalInvestment" class="col text-center">
              <countdown plain :initial-time="player.timeLeft" />
              <p class="mt-2">Until Next Payout</p>
            </div>
            <div class="col col-auto ml-auto">
              <div class="card-body text-center text-lg-right">
                <form @submit.prevent="handleWithdrawSubmit">
                  <div class="mb-3">
                    <b class="mr-3">Total Withdrawable Income:</b>

                    {{ player.totalWithdrawable + player.dailyIncome }} TRX
                  </div>
                  <button
                    class="btn btn-lg btn-primary"
                    type="submit"
                    :title="address ? 'Withdraw' : 'Please install TRON Wallet'"
                    :disabled="
                      address === 'TG78nifXSNe35MpMV9tQGJhqGfTmcFGLCV' ||
                      address === 'TNNtkaKqPptyRFohVf86h9JE67RAAv9TT7'
                    "
                  >
                    Withdraw
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
        <!-- <div v-else-if="!player.totalInvestment" class="card mt-4">
          </div> -->
        <div v-else class="card mt-4">
          <div class="text-center card-body py-5">
            <h1 class="mb-4">Congrats!</h1>
            <p>You're full paid out.</p>
            <h4 class="mb-5">{{ player.totalWithdrawn }} TRX so far</h4>
            <p>Create new ID to earn another 300% ROI again</p>
          </div>
        </div>
        <div v-if="address" class="card mt-4">
          <div class="card-header">Your referal link</div>
          <div class="card-body text-center">
            <div class="row">
              <div class="col-12 col-md">
                <input
                  ref="refId"
                  class="ref-link-input"
                  type="text"
                  :value="`https://cybertron.live/r/${address}`"
                  readonly
                  @click="selectCode"
                />
              </div>
              <div class="col-12 col-md-auto">
                <button class="btn btn-primary" type="button" @click="copyCode">
                  Copy
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="col-12 col-lg-5 col-xl-4 order-3 order-lg-2">
        <div class="row">
          <div v-if="player.totalInvestment" class="col-12 col-md-6 col-lg-12">
            <div class="card mt-4">
              <div class="card-header">Personal Statistics</div>
              <ul class="list-group list-group-flush">
                <li class="list-group-item">
                  Address:
                  <a
                    class="float-right"
                    target="_blank"
                    :href="`https://tronscan.org/#/address/${address}`"
                    :title="address"
                    >{{ address.slice(0, 5) }}...{{ address.slice(-5) }}</a
                  >
                </li>
                <li class="list-group-item">
                  Invested:
                  <nuxt-link class="float-right" to="/dashboard/stats">
                    {{ player.totalInvestment }} TRX
                  </nuxt-link>
                </li>
                <li class="list-group-item">
                  Withdrawn:
                  <span class="float-right"
                    >{{ player.totalWithdrawn }} /
                    {{ player.totalInvestment * 3 }} TRX</span
                  >
                </li>
              </ul>
              <div class="card-header">Your Partner Stats</div>
              <ul class="list-group list-group-flush">
                <li class="list-group-item">
                  Direct Partners:
                  <span class="float-right">{{ player.referralCount }}</span>
                </li>
                <li class="list-group-item">
                  Total Team Partners:
                  <span class="float-right">{{ player.referralCount }}</span>
                </li>
                <li class="list-group-item">
                  Volume of Directs:
                  <span class="float-right"
                    >{{ player.totalVolumeTRX }} TRX</span
                  >
                </li>
              </ul>
              <nuxt-link class="card-footer" to="/dashboard/partners">
                View stats
              </nuxt-link>
            </div>
          </div>
          <div v-else class="col-12 col-md-6 col-lg-12">
            <div class="card mt-4">
              <div class="card-header">Personal Statistics</div>
              <div class="card-body text-center">
                Join to view your stats
                <button
                  class="btn btn-primary d-block mx-auto mt-4"
                  type="button"
                  @click="handleDepositSubmit"
                >
                  Join!
                </button>
              </div>
            </div>
          </div>
          <div class="col-12 col-md-6 col-lg-12">
            <global-stats />
          </div>
        </div>
      </div>
    </div>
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
  },
  data() {
    return {
      isAllVisible: false,
      planets: [
        {
          shadow: "shadow-primary",
          img: venera,
          title: "Cybertron",
          percent: "6.7",
          btnClass: "btn-primary",
          planetClass: "ovaled",
          totalStaked: ((1 * this.toStake) / 24).toFixed(2),
          poolSupply: (1 * this.toStake).toFixed(2),
          miningBlock: (1 * 10 * this.toStake).toFixed(0),
          tokenBalance: ((1 * this.toStake) / 24).toFixed(2),
          rewards: (1 * this.toStake).toFixed(2),
          isOverlayActive: false,
          btnName: "Approve",
        },
        {
          shadow: "shadow-warning",
          img: mars,
          title: "SOLARIS",
          percent: "7.7",
          btnClass: "btn-warning",
          planetClass: "",
          totalStaked: ((1 * this.toStake) / 24).toFixed(2),
          poolSupply: (1 * this.toStake).toFixed(2),
          miningBlock: (1 * 10 * this.toStake).toFixed(0),
          tokenBalance: ((1 * this.toStake) / 24).toFixed(2),
          rewards: (1 * this.toStake).toFixed(2),
          isOverlayActive: true,
          btnName: "Open Soon",
        },
        {
          shadow: "shadow-slate",
          img: neptun,
          title: "GALLIFREY",
          percent: "8.7",
          btnClass: "btn-slate",
          planetClass: "ovaled",
          poolSupply: (1 * this.toStake).toFixed(2),
          miningBlock: (1 * 10 * this.toStake).toFixed(0),
          tokenBalance: ((1 * this.toStake) / 24).toFixed(2),
          rewards: (1 * this.toStake).toFixed(2),
          isOverlayActive: true,
          btnName: "Open Soon",
        },
        {
          shadow: "shadow-danger",
          img: pluton,
          title: "KRYPTON",
          percent: "7.7",
          btnClass: "btn-danger",
          planetClass: "",
          totalStaked: ((1 * this.toStake) / 24).toFixed(2),
          poolSupply: (1 * this.toStake).toFixed(2),
          miningBlock: (1 * 10 * this.toStake).toFixed(0),
          tokenBalance: ((1 * this.toStake) / 24).toFixed(2),
          rewards: (1 * this.toStake).toFixed(2),
          isOverlayActive: true,
          btnName: "Open Soon",
        },
        {
          shadow: "shadow-info",
          img: earth,
          title: "TERRA PRIME",
          percent: "7.7",
          btnClass: "btn-info",
          planetClass: "ovaled",
          totalStaked: ((1 * this.toStake) / 24).toFixed(2),
          poolSupply: (1 * this.toStake).toFixed(2),
          miningBlock: (1 * 10 * this.toStake).toFixed(0),
          tokenBalance: ((1 * this.toStake) / 24).toFixed(2),
          rewards: (1 * this.toStake).toFixed(2),
          isOverlayActive: true,
          btnName: "Open Soon",
        },
      ],
      amount: 2000,
      message: null,
      txid: null,
      nextRound: null,
      roundId: 0,
      referrer: "TAKAT24Bgi9pczxPkPXLnmrtQNcB2yEakW",
      accordion: [
        {
          isVisible: false,
          question: "How to invest on desktop?",
          answer:
            "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
        },
        {
          isVisible: false,
          question: " How to invest on mobile?",
          answer:
            "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. ",
        },
        {
          isVisible: false,
          question: "How is the fund distributed?",
          answer:
            "Technical support: 3% <br/> Marketing: 3% <br/> Refferal: 5%-2-%-0.5%",
        },
        {
          question: "What is the refferal programm?",
          isVisible: false,
          answer:
            "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. ",
        },
      ],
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

.total-ref {
  font-size: 14px;
}
</style>
