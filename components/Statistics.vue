<template>
  <div class="card border mb-5">
    <div class="d-flex">
      <div v-if="icon" class="card-header">
        <img
          :src="isPlanet ? icon : require(`~/assets/images/icon/${icon}.svg`)"
          class="image-content-img"
          alt=""
        />
      </div>
      <div :class="{'border-left': icon}"  class="card-header text-uppercase text-left w-100">
      <span :class=" textClass ? `text-gradient-${textClass}` : ''">
        {{ title }}
      </span>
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
    'isPlanet',
    'textClass'
  ],
};
</script>