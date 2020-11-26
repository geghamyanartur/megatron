<template>
  <div v-if="address && address === owner" class="container">
    <div class="row">
      <div class="col col-md-6 col-xl-4">
        <div class="card">
          <div class="card-header">
            <div class="m-0">Platform Fees</div>
          </div>
          <form class="card-body" @submit.prevent="handleFormSubmit(form1)">
            <fieldset class="form-group">
              <input
                v-model="form1.amount"
                type="number"
                class="form-control"
                :step="10"
                placeholder="Amount"
                required
              />
              <small>Total Available: {{ r1 }} TRX</small>
            </fieldset>
            <fieldset class="form-group">
              <input
                v-model="form1.address"
                type="text"
                class="form-control"
                placeholder="Address"
                required
              />
            </fieldset>
            <button class="btn btn-lg btn-primary btn-block" type="submit">
              Withdraw
            </button>
          </form>
        </div>
      </div>
      <div class="col col-md-6 col-xl-4">
        <div class="card">
          <div class="card-header">
            <div class="m-0">Unclaimed Referals</div>
          </div>
          <form class="card-body" @submit.prevent="handleFormSubmit(form2)">
            <fieldset class="form-group">
              <input
                v-model="form2.amount"
                type="number"
                class="form-control"
                :step="10"
                placeholder="Amount"
                required
              />
              <small>Total Available: {{ r2 }} TRX</small>
            </fieldset>
            <fieldset class="form-group">
              <input
                v-model="form2.address"
                type="text"
                class="form-control"
                placeholder="Address"
                required
              />
            </fieldset>
            <button class="btn btn-lg btn-primary btn-block" type="submit">
              Withdraw
            </button>
          </form>
        </div>
      </div>
      <div class="col col-md-6 col-xl-4">
        <div class="card">
          <div class="card-header">
            <div class="m-0">Add Superincome</div>
          </div>
          <form class="card-body" @submit.prevent="handleFormSubmit(form3)">
            <fieldset class="form-group">
              <input
                v-model="form3.amount"
                type="number"
                class="form-control"
                :step="10"
                placeholder="Amount"
                required
              />
              <small>Total Available: {{ r3 }} TRX</small>
            </fieldset>
            <fieldset class="form-group">
              <input
                v-model="form3.address"
                type="text"
                class="form-control"
                placeholder="Address"
                required
              />
            </fieldset>
            <button class="btn btn-lg btn-primary btn-block" type="submit">
              Submit
            </button>
          </form>
        </div>
      </div>
      <div class="col-12 col-md-6 col-xl-4">
        <div class="card mt-5">
          <div class="card-header">
            <div class="m-0">Transfer Ownership</div>
          </div>
          <form class="card-body" @submit.prevent="handleOwnerSubmit">
            <fieldset class="form-group">
              <input
                v-model="form4.address"
                type="text"
                class="form-control"
                placeholder="Address"
                required
              />
            </fieldset>
            <button class="btn btn-lg btn-primary btn-block" type="submit">
              Submit
            </button>
          </form>
        </div>
      </div>
      <div class="col-12 col-md-6 col-xl-4">
        <div class="card mt-5">
          <div class="card-header">
            <div class="m-0">Distribute Daily Rewards</div>
          </div>
          <form class="card-body" @submit.prevent="handleDistributeSubmit">
            <fieldset class="form-group">
              <input
                v-model="form5.investor"
                type="text"
                class="form-control"
                placeholder="First Place Investor Address"
              />
            </fieldset>
            <fieldset class="form-group">
              <input
                v-model="form5.promoter"
                type="text"
                class="form-control"
                placeholder="First Place Promoter Address"
              />
            </fieldset>
            <button class="btn btn-lg btn-primary btn-block" type="submit">
              Submit
            </button>
          </form>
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
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

const MESSAGES = {
  NO_TRONWEB: {
    title: 'Please install TRON Wallet',
    body:
      '<a href="https://www.tronlink.org/" target="_blank">www.tronlink.org</a>',
    closeable: true,
  },
  NO_CONNECTION: {
    title: 'Please activate TRON Wallet',
    body: '',
    closeable: true,
  },
  WRONG_NETWORK: {
    title: 'Please Switch to supported network',
    body: '',
    closeable: true,
  },
  CONFIRM: {
    title: 'Please confirm the poped up transaction',
    body: '',
    closeable: false,
  },
  WAIT: {
    title: 'Please wait...',
    body: 'Confirming for the transaction',
    closeable: true,
  },
  CANCELLED: {
    title: 'Ooops...',
    body: 'Transaction has been cancelled',
    closeable: true,
  },
  INVESTED: {
    title: 'Congrats!',
    body: "You've successfully joined",
    closeable: true,
  },
  WITHDRAWN: {
    title: 'Congrats!',
    body: "You've successfully claimed your income!",
    closeable: true,
  },
};

export default {
  data() {
    return {
      message: null,
      txid: null,
      r1: 0,
      r2: 0,
      r3: 0,
      owner: null,
      form1: {
        numberUI: 1,
        amount: null,
        address: '',
      },
      form2: {
        numberUI: 2,
        amount: null,
        address: '',
      },
      form3: {
        numberUI: 3,
        amount: null,
        address: '',
      },
      form4: {
        address: '',
      },
      form5: {
        investor: '',
        promoter: '',
      },
    };
  },
  computed: {
    ...mapGetters({
      address: 'auth/address',
      isConnected: 'auth/isConnected',
      player: 'auth/player',
      stats: 'stats/data',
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
  },
  watch: {
    address(to) {
      console.log(to, this.owner);
      this.loadPlayer(to);
    },
  },
  async mounted() {
    this.r1 = this.$tronWeb().fromSun(
      await this.$contracts.cyberTron().r1().call({
        from: 'TJQFcT7Wn4nwCp3fFqWij2brBARwGTGSuG',
      }),
      'trx'
    );
    this.r2 = this.$tronWeb().fromSun(
      await this.$contracts.cyberTron().r2().call({
        from: 'TJQFcT7Wn4nwCp3fFqWij2brBARwGTGSuG',
      }),
      'trx'
    );
    this.r3 = this.$tronWeb().fromSun(
      await this.$contracts.cyberTron().r3().call({
        from: 'TJQFcT7Wn4nwCp3fFqWij2brBARwGTGSuG',
      }),
      'trx'
    );
    this.owner = this.$tronWeb().address.fromHex(
      await this.$contracts.cyberTron().owner().call({
        from: 'TJQFcT7Wn4nwCp3fFqWij2brBARwGTGSuG',
      })
    );
    await this.login();
    await this.loadStats();
    if (this.address) {
      this.loadPlayer(this.address);
    }
  },
  methods: {
    ...mapActions({
      login: 'auth/login',
      loadPlayer: 'auth/loadPlayer',
      loadStats: 'stats/load',
    }),
    async handleFormSubmit(form) {
      if (!this.isConnected) {
        this.message = 'NO_CONNECTION';
        return;
      }
      if (!this.$contracts.cyberTron()) {
        this.message = 'WRONG_NETWORK';
        return;
      }
      if (!this.address) {
        this.message = 'NO_TRONWEB';
        return;
      }
      this.message = 'CONFIRM';
      const amount = this.$tronWeb().toSun(form.amount, 'trx');
      try {
        this.txid = await this.$contracts
          .cyberTron()
          .withdrawFees(amount, form.address, form.numberUI)
          .send({
            address: this.address,
          });
        this.message = 'WAIT';
      } catch (err) {
        console.error(err);
        this.message = 'CANCELLED';
      }
    },
    async handleOwnerSubmit() {
      if (!this.isConnected) {
        this.message = 'NO_CONNECTION';
        return;
      }
      if (!this.$contracts.cyberTron()) {
        this.message = 'WRONG_NETWORK';
        return;
      }
      if (!this.address) {
        this.message = 'NO_TRONWEB';
        return;
      }
      this.message = 'CONFIRM';
      try {
        this.txid = await this.$contracts
          .cyberTron()
          .transferOwnership(this.form4.address)
          .send({
            address: this.address,
          });
        this.message = 'WAIT';
      } catch (error) {
        console.error(error);
        this.message = 'CANCELLED';
      }
    },
    async handleDistributeSubmit() {
      if (!this.isConnected) {
        this.message = 'NO_CONNECTION';
        return;
      }
      if (!this.$contracts.cyberTron()) {
        this.message = 'WRONG_NETWORK';
        return;
      }
      if (!this.address) {
        this.message = 'NO_TRONWEB';
        return;
      }
      this.message = 'CONFIRM';
      const investor =
        this.form5.investor || '0x0000000000000000000000000000000000000000';
      const promoter =
        this.form5.promoter || '0x0000000000000000000000000000000000000000';
      try {
        this.txid = await this.$contracts
          .cyberTron()
          .startNewRound(investor, promoter)
          .send({
            address: this.address,
          });
        this.message = 'WAIT';
      } catch (error) {
        console.error(error);
        this.message = 'CANCELLED';
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.modal {
  background: transparent;
  color: #222;
  display: block;
  transform: scale(0);

  &-dialog {
    transform: scaleX(0);
  }

  &-content {
    border: 0;
    border-radius: 0 15px 0 15px;
  }

  &.open {
    background: rgba(0, 0, 0, 0.5);
    transform: scale(1);
    transition: background 0.1s;

    .modal-dialog {
      transform: scaleX(1);
      transition: transform 0.3s ease 0.2s;
    }
  }
}
</style>
