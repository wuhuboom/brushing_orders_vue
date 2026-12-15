<template>
  <main class="das-page vip-design-page vip-levels-page">
    <DasPageHeader title-key="das.page.vip" />
    <section class="vip-levels-main">
      <div class="poetic-vip-intro">
        <div class="wester-vip-meta">
          <small>{{ $t("das.wester.tierProgression") }}</small>
          <b v-if="currentLevelIndex >= 0" class="wester-vip-active">
            <span aria-hidden="true">★</span>
            {{ $t("das.wester.vipActive") }}
            {{ displayLevels[currentLevelIndex].name || "VIP " + (currentLevelIndex + 1) }}
          </b>
        </div>
        <span class="wester-vip-script">
          <img v-if="$i18n.locale === 'en'" src="/westermedia333/membership.png" :alt="$t('das.wester.membership')" />
          <template v-else>{{ $t("das.wester.membership") }}</template>
        </span>
        <h1>{{ $t("das.wester.privilegesYield") }}</h1>
        <p>{{ $t("das.wester.vipHint") }}</p>
        <strong class="wester-vip-guarantee">{{ $t("das.wester.vipGuarantee") }}</strong>
      </div>
      <div ref="levelList" class="vip-levels-list">
        <span
          ref="progressLine"
          class="reference-hidden"
          :style="{ height: timelineProgress }"
          aria-hidden="true"
        ></span>
        <article
          v-for="(item, index) in displayLevels"
          :key="item.id || item.level || index"
          :ref="(element) => setLevelCard(element, index)"
          class="vip-levels-card"
          :style="{ '--tier-index': index }"
          :class="{ 'is-current': isCurrent(item), 'is-featured': String(item.level) === '3', 'is-royal': String(item.level) === '5' }"
        >
          <img
            v-if="isCurrent(item)"
            class="vip-current-check"
            src="/westermedia333/vip-current.png"
            alt=""
          />
          <header class="poetic-vip-card-head">
            <div>
              <div class="vip-levels-card__head">
                <img
                  v-if="levelIcon(item)"
                  class="poetic-vip-api-icon"
                  :src="levelIcon(item)"
                  alt=""
                  @error="$event.target.style.display = 'none'"
                  @load="$event.target.style.display = ''"
                />
                <h2>{{ item.name || "VIP " + (item.level || index + 1) }}</h2>
                <span v-if="isCurrent(item)">{{ $t("das.wester.vipActive") }}</span>
                <span v-else-if="tierLabels[item.level]" class="wester-tier-label" :data-tier="item.level">
                  {{ $t(tierLabels[item.level]) }}
                </span>
              </div>
              <p>
                {{ $t(isCurrent(item) ? "das.wester.tierFloor" : "das.wester.threshold") }}:
                <strong>{{ item.metrics.price }}</strong>
              </p>
            </div>
            <div class="poetic-vip-yield">
              <small>{{ $t("das.vip.commission") }}</small
              ><strong>{{ item.metrics.profitPerTransaction }}</strong>
            </div>
          </header>
          <div class="poetic-vip-metrics">
            <div>
              <span>{{ $t("das.wester.yieldPerTransaction") }}</span
              ><strong>{{ item.metrics.profitPerTransaction }}</strong>
            </div>
            <div>
              <span>{{ $t("das.wester.datasetVolume") }}</span
              ><strong>{{ $t("das.wester.dataSetValue", { amount: item.metrics.dataPerSet }) }}</strong>
            </div>
            <div>
              <span>{{ $t("das.wester.perTransaction") }}</span
              ><strong>{{ $t("das.wester.yieldValue", { amount: item.metrics.profitPerTransaction }) }}</strong>
            </div>
            <div>
              <span>{{ $t("das.wester.mergedReturn") }}</span
              ><strong>{{ $t("das.wester.yieldValue", { amount: item.metrics.mergedProfit }) }}</strong>
            </div>
            <div>
              <span>{{ $t("das.wester.dailyAllocation") }}</span
              ><strong>{{ $t("das.wester.dailyAllocationValue", { amount: item.metrics.tasksPerDay }) }}</strong>
            </div>
          </div>
          <details class="poetic-vip-description">
          <summary
            class="poetic-vip-state"
            :class="{
              'is-current': isCurrent(item),
              'is-attained':
                currentLevelIndex >= 0 && index <= currentLevelIndex,
            }"
          >
            <img v-if="isCurrent(item)" class="vip-state-symbol" src="/westermedia333/vip-privileges.svg" alt="" />
            <span>{{ isCurrent(item) ? $t("das.wester.privilegesUnlocked") : $t('das.design.upgradeVip', { level: item.level || index + 1 }) }}</span>
            <strong v-if="isCurrent(item)"> · {{ $t("das.wester.currentState") }}</strong>
            <img
              v-else-if="currentLevelIndex < 0 || index > currentLevelIndex"
              src="/westermedia333/lock.png"
              alt=""
            />
          </summary>
            <p v-for="(line, lineIndex) in (item.description ? item.metricRows : [])" :key="lineIndex">
              {{ line }}
            </p>
          </details>
        </article>
      </div>
    </section>
    <WesterFooter class="vip-levels-footer" />
  </main>
</template>

<script setup>
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
} from "vue";
import { getLevel, userGetInfo } from "@/api/apis";
import DasPageHeader from "@/components/DasPageHeader.vue";
import WesterFooter from "@/components/WesterFooter.vue";
import { resolveProfileImageUrl } from "@/utils/avatar";
import {
  getMemberLevelDescriptionLines,
  getMemberLevelMetrics,
  memberLevelMatchesUser,
} from "@/utils/memberLevel";

const levels = ref([]);
const tierLabels = {
  2: "das.wester.sapphire",
  3: "das.wester.popular",
  4: "das.wester.amberBronze",
  5: "das.wester.royalApex",
};
const user = ref({});
const levelList = ref(null);
const progressLine = ref(null);
const levelCards = ref([]);
const timelineProgress = ref("0px");
const imageBase =
  window.g?.VITE_API_IMG_URL || import.meta.env.VITE_API_IMG_URL || "";

const displayLevels = computed(() =>
  levels.value.map((level) => {
    const metrics = getMemberLevelMetrics(level);
    const descriptionLines = getMemberLevelDescriptionLines(level.description);
    return {
      ...level,
      metrics,
      metricRows: descriptionLines.length
        ? descriptionLines
        : [
            `${metrics.dataPerSet} data per set`,
            `Profit per transaction ${metrics.profitPerTransaction}`,
            `${metrics.mergedProfit} profit of merged data`,
            `${metrics.tasksPerDay} sets tasks per day`,
          ],
    };
  }),
);

const levelIcon = (item) =>
  resolveProfileImageUrl(item.icon, imageBase) ||
  resolveProfileImageUrl(item.iconUrl, imageBase) ||
  (isCurrent(item) ? resolveProfileImageUrl(user.value.userLevel?.icon, imageBase) : "");
const isCurrent = (item) => memberLevelMatchesUser(item, user.value);
const currentLevelIndex = computed(() =>
  displayLevels.value.findIndex(isCurrent),
);
const setLevelCard = (element, index) => {
  if (element) levelCards.value[index] = element;
};
const updateTimelineProgress = () => {
  const card = levelCards.value[currentLevelIndex.value];
  const node = card?.querySelector(".vip-design-card__node");
  if (!card || !node || !progressLine.value) {
    timelineProgress.value = "0px";
    return;
  }
  const height =
    card.offsetTop +
    node.offsetTop +
    node.offsetHeight / 2 -
    progressLine.value.offsetTop;
  timelineProgress.value = `${Math.max(0, height)}px`;
};

let timelineObserver;

watch(
  [displayLevels, currentLevelIndex],
  async () => {
    await nextTick();
    updateTimelineProgress();
  },
  { flush: "post" },
);

onMounted(async () => {
  timelineObserver = new ResizeObserver(updateTimelineProgress);
  if (levelList.value) timelineObserver.observe(levelList.value);
  try {
    levels.value = (await getLevel()).data || [];
  } catch (_) {}
  try {
    user.value = (await userGetInfo()).data || {};
  } catch (_) {}
  await nextTick();
  updateTimelineProgress();
});

onBeforeUnmount(() => timelineObserver?.disconnect());
</script>
