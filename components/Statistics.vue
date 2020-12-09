<template>
  <div class="card border mb-5">
    <div class="d-flex">
      <div class="card-header border">
        <img
          :src="require(`~/assets/images/icon/${icon}.svg`)"
          class="image-content-img"
          alt=""
        />
      </div>
      <div class="card-header border text-uppercase w-100">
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