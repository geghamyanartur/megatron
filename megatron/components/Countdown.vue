<template>
  <div class="d-flex justify-content-center">
    <span v-if="days" class="days" :class="{ plain }">{{ days }}</span>
    <span class="hours" :class="{ plain }">{{ hours }}</span>
    <span class="minutes" :class="{ plain }">{{ minutes }}</span>
    <span class="seconds" :class="{ plain }">{{ seconds }}</span>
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
      time: this.initialTime,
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
span {
  font-size: 24px;
  display: inline-block;
  position: relative;
  border-radius: 50%;
  padding: 12px;
  height: 75px;
  width: 75px;
  text-align: center;

  &:not(.plain) {
    background: rgba($body-bg, 0.5);
    border: 2px solid $body-bg;
  }

  @include media-breakpoint-up(sm) {
    font-size: 32px;
    height: 100px;
    width: 100px;
  }

  &:before {
    font-size: 12px;
    display: block;
    position: absolute;
    text-align: center;
    width: 100%;
    bottom: 10px;
    left: 0;

    @include media-breakpoint-up(sm) {
      bottom: 15px;
      font-size: 14px;
    }
  }

  &:not(:last-child) {
    margin-right: 15px;
    &:after {
      color: $body-bg;
      content: ':';
      position: absolute;
      right: -16px;
      top: 20px;
    }
  }

  &.days:before {
    content: 'Days';
  }

  &.hours:before {
    content: 'Hours';
  }

  &.minutes:before {
    content: 'Minutes';
  }

  &.seconds:before {
    content: 'Seconds';
  }
}
</style>
