<template>
  <div class="wester-tasks">
    <div v-if="goodsList.length" ref="strip" class="wester-task-strip" @scroll.passive="selectVisible">
      <div
        v-for="({ item, logicalIndex }, index) in slides"
        :key="`${index}-${item.id ?? item.orderNo ?? logicalIndex}`"
        class="wester-task-tile"
        role="img"
        :aria-label="item.goodsName || `${$t('das.page.productDetails')} ${logicalIndex + 1}`"
        :data-active="visibleIndex === index"
      >
        <img
          v-if="imageUrl(item.coverUrl) && !failedImages.has(item.coverUrl)"
          :src="imageUrl(item.coverUrl)"
          alt=""
          draggable="false"
          @error="failedImages.add(item.coverUrl)"
        />
        <DasImagePlaceholder v-else />
      </div>
    </div>
    <slot />
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { getGoodsList } from "@/api/apis";
import { resolveProfileImageUrl } from "@/utils/avatar";
import DasImagePlaceholder from "@/components/DasImagePlaceholder.vue";

const goodsList = ref([]);
const failedImages = ref(new Set());
const selected = ref(3);
const visibleIndex = ref(0);
const slides = computed(() => Array.from({ length: 5 }, () =>
  goodsList.value.map((item, logicalIndex) => ({ item, logicalIndex })),
).flat());
const strip = ref(null);
const imageUrl = (path) => resolveProfileImageUrl(path, window.g?.VITE_API_IMG_URL || "");
let animation;
let refreshTimer;
let settleTimer;
let pageAlive = false;

const getList = async () => {
  try {
    const response = await getGoodsList();
    if (!pageAlive) return;
    const nextGoods = Array.isArray(response.data) ? response.data : [];
    const signature = (list) => JSON.stringify(list.map((item) => [
      item.id ?? item.orderNo, item.coverUrl, item.goodsName, item.price, item.rating,
    ]));
    if (signature(nextGoods) !== signature(goodsList.value)) {
      const previous = goodsList.value[selected.value];
      const preservedIndex = previous ? nextGoods.findIndex((item) =>
        String(item.id ?? item.orderNo) === String(previous.id ?? previous.orderNo),
      ) : -1;
      goodsList.value = nextGoods;
      selected.value = preservedIndex >= 0 ? preservedIndex : Math.min(selected.value, Math.max(0, nextGoods.length - 1));
    }
  } catch (_) {
  } finally {
    if (pageAlive) refreshTimer = setTimeout(getList, 10000);
  }
};

const selectVisible = () => {
  const container = strip.value;
  if (!container) return;
  const bounds = container.getBoundingClientRect();
  const center = bounds.left + container.clientWidth / 2;
  let nearest = 0;
  let distance = Infinity;
  container.querySelectorAll('.wester-task-tile').forEach((tile, index) => {
    const rect = tile.getBoundingClientRect();
    const offset = Math.abs(rect.left + rect.width / 2 - center);
    if (offset < distance) { nearest = index; distance = offset; }
  });
  visibleIndex.value = nearest;
  selected.value = nearest % goodsList.value.length;
  clearTimeout(settleTimer);
  const remaining = container.scrollWidth - container.clientWidth - container.scrollLeft;
  if (container.scrollLeft < 1 || remaining < 1) {
    recenter();
  } else {
    settleTimer = setTimeout(recenter, 120);
  }
};
const recenter = () => {
  const container = strip.value;
  const count = goodsList.value.length;
  if (!container || !count) return;
  const tiles = container.querySelectorAll('.wester-task-tile');
  const targetIndex = count * 2 + selected.value;
  if (targetIndex === visibleIndex.value) return;
  const shift = tiles[targetIndex].getBoundingClientRect().left - tiles[visibleIndex.value].getBoundingClientRect().left;
  visibleIndex.value = targetIndex;
  container.scrollTo({ left: container.scrollLeft + shift, behavior: "instant" });
};
const revealSelected = (index, smooth = true) => {
  const container = strip.value;
  const tile = container?.querySelectorAll('.wester-task-tile')[index];
  if (!tile) return;
  const bounds = container.getBoundingClientRect();
  const target = tile.getBoundingClientRect();
  const left = container.scrollLeft + target.left - bounds.left - (container.clientWidth - target.width) / 2;
  container.scrollTo({
    left: Math.max(0, Math.min(left, container.scrollWidth - container.clientWidth)),
    behavior: smooth && !window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "instant",
  });
};
const resetPosition = () => revealSelected(goodsList.value.length * 2 + selected.value, false);
watch(goodsList, resetPosition, { flush: "post" });
watch(strip, (element, _previous, onCleanup) => {
  if (!element) return;
  const observer = new ResizeObserver(resetPosition);
  observer.observe(element);
  onCleanup(() => observer.disconnect());
});
onMounted(() => {
  pageAlive = true;
  getList();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  animation = setInterval(() => {
    if (goodsList.value.length > 1) revealSelected(visibleIndex.value + 1);
  }, 2600);
});

onBeforeUnmount(() => {
  pageAlive = false;
  clearInterval(animation);
  clearTimeout(refreshTimer);
  clearTimeout(settleTimer);
});
</script>
