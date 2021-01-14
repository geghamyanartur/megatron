<template>
  <div class="d-flex justify-content-between align-items-center">
    <p v-if="days" class="time-item">{{ days }}</p>
    <p v-if="days" class="time-item">:</p>
    <p class="time-item">{{ hours }}</p>
    <p class="time-item">:</p>
    <p class="time-item">{{ minutes }}</p>
    <p class="time-item">:</p>
    <p class="time-item">{{ seconds }}</p>
  </div>
</template>

<script>
const MINUTE = 60;
const HOUR = MINUTE * 60;
const DAY = HOUR * 24;

export default {
  props: {
    initialTime: {
      type: Number,
      default: 0,
    },
    plain: {
      type: Boolean,
      default: false,
    },
    showDays: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      time: Math.floor(
        (new Date("Jan 24 2021 02:00:00 UTC").getTime() - Date.now()) / 1000
      ),
    };
  },
  computed: {
    days() {
      return Math.floor(this.time / DAY);
    },
    hours() {
      let res = Math.floor(this.time / HOUR);
      if (this.showDays) {
        res -= this.days * 24;
      }
      return res;
    },
    minutes() {
      let res = Math.floor(this.time / 60) - this.hours * 60;
      if (this.showDays) {
        res -= this.days * 24 * 60;
      }
      return res;
    },
    seconds() {
      let res = this.time - this.minutes * 60 - this.hours * HOUR;
      if (this.showDays) {
        res -= this.days * DAY;
      }
      return res;
    },
  },
  watch: {
    initialTime(to) {
      this.time = to;
    },
  },
  mounted() {
    setInterval(() => {
      this.time -= 1;
    }, 1000);
  },
};
</script>

<style lang="scss" scoped>
.time-item {
  display: inline-block;
  width: 45px;
  text-align: center;
  margin-bottom: 0;

  @include media-breakpoint-up(lg) {
    margin-bottom: -16px;
  }
}
</style>
