<template>
  <main class="das-page bp-home-page">
    <HeaderTop />
    <div class="wm-page-scroll maddox-home-scroll">
      <MaddoxHome />
    </div>
  </main>
</template>

<script setup>
import HeaderTop from "@/components/HeaderTop.vue";
import MaddoxHome from "./components/MaddoxHome.vue";
</script>

<style>
.maddox-home-scroll {
  container: maddox / inline-size;
}
</style>
