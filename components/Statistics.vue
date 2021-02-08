<template>
  <div class="card border mb-5">
    <div class="d-flex">
      <div v-if="icon" class="card-header">
        <img
          :src="require(`~/assets/images/icon/${icon}.svg`)"
          class="image-content-img"
          alt=""
        />
      </div>
      <div :class="{'border-left': icon}" class="card-header text-uppercase w-100">
        {{ title }}
      </div>
    </div>
    <div class="card-body p-0">
      <slot />
    </div>
  </div>
</template>
<script>
export default {
  props: [
    'icon',
    'title',
  ],
};
</script>
<style lang="scss" scoped>
.card-header {
    background: -webkit-linear-gradient($warning-gradient);
        -webkit-text-fill-color: transparent;
        -webkit-background-clip: text;
}
</style>