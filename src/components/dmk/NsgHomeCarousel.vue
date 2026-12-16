<template>
  <section
    ref="carousel"
    class="home-carousel"
    :aria-label="$t('das.dmk.advertisement')"
    @pointerenter="hovered = $event.pointerType === 'mouse'"
    @pointerleave="hovered = false"
    @focusin="keyboardFocus = $event.target.matches(':focus-visible')"
    @focusout="keyboardFocus = false"
  >
    <Swipe
      ref="swipe"
      class="home-carousel__slides"
      :autoplay="visible && !hovered && !keyboardFocus && !reduceMotion ? 5000 : 0"
      :duration="reduceMotion ? 0 : 400"
      :show-indicators="false"
      @change="active = $event"
    >
      <SwipeItem v-for="(slide, index) in slides" :key="slide.name" :aria-hidden="index !== active">
        <img :src="`/nsg16/marketing/assets/home-${slide.name}.webp`" :alt="slide.alt" lang="es-MX" />
      </SwipeItem>
    </Swipe>
    <div class="home-carousel__dots">
      <button
        v-for="(slide, index) in slides"
        :key="slide.name"
        type="button"
        :aria-label="slide.alt"
        lang="es-MX"
        :aria-current="index === active"
        @click="swipe.swipeTo(index)"
      ></button>
    </div>
  </section>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { Swipe, SwipeItem } from "vant";

const slides = [
  { name: "jobs", alt: "Los trabajos a tiempo parcial más populares en 2026" },
  { name: "mexico", alt: "Información sobre la certificación del Gobierno de México" },
  { name: "banks", alt: "BBVA México, Banco Azteca, Spin by OXXO, Santander México y Mercado Pago" },
  { name: "salary", alt: "Anuncio de un salario diario de 3000 pesos" },
];
const carousel = ref(null);
const swipe = ref(null);
const active = ref(0);
const visible = ref(false);
const hovered = ref(false);
const keyboardFocus = ref(false);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const observer = new IntersectionObserver(([entry]) => {
  visible.value = entry.isIntersecting;
});
onMounted(() => observer.observe(carousel.value));
onBeforeUnmount(() => observer.disconnect());
</script>

<style scoped>
.home-carousel { width: 100%; min-width: 0; }
.home-carousel__slides {
  aspect-ratio: 1815 / 866;
  cursor: default;
  background: #0b1227;
  border-radius: 16px;
  box-shadow: 0 0 0 1px #ffffff26, 0 16px 40px #0004;
}
.home-carousel__slides img { display: block; width: 100%; height: 100%; object-fit: contain; }
.home-carousel__dots { display: flex; justify-content: center; margin-top: 4px; }
.home-carousel__dots button { display: grid; place-items: center; width: 26px; height: 32px; }
.home-carousel__dots button::before {
  content: "";
  width: 7px;
  height: 7px;
  border-radius: 8px;
  background: #ffffff80;
}
.home-carousel__dots button[aria-current="true"]::before {
  width: 22px;
  background: var(--nsg-gradient);
}
</style>
