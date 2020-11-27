<template>
  <div />
</template>

<script>
export default {
  async mounted() {
    await this.$localForage.setItem('r', this.$route.params.id);
    this.$router.push('/');
  },
};
</script>

<style>
</style>
