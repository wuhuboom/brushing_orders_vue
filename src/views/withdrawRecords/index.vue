<template>
  <main class="das-page withdraw-history-page">
    <DasPageHeader title-key="das.page.withdrawHistory" back-to="/withdraw" />
    <header class="wester-document-intro">
      <img v-if="$i18n.locale === 'en'" class="wester-withdraw-history-heading" src="/westermedia333/withdraw-history-heading.svg" :alt="$t('das.page.withdrawHistory')" />
      <h2 v-else>{{ $t('das.page.withdrawHistory') }}</h2>
    </header>
    <section class="withdraw-history-body">
      <div class="withdraw-record-tabs">
        <button
          v-for="tab in tabs"
          :key="tab.status"
          class="withdraw-record-tab"
          :class="{ 'withdraw-record-tab--active': active === tab.status }"
          type="button"
          @click="switchTab(tab.status)"
        >
          {{ $t(tab.label) }}
        </button>
      </div>
      <van-list
        class="withdraw-history-list"
        v-model:loading="loading"
        :finished="finished"
        :finished-text="$t('das.design.withdrawHistoryEnd')"
        @load="load"
      >
        <template #loading><ReferenceLoading /></template>
        <article
          v-for="item in items"
          :key="item.id"
          :class="[
            `is-status-${String(item.status)}`,
            {
              'has-reason':
                String(item.status) === '3' && rejectionReason(item),
            },
          ]"
        >
          <div class="withdraw-history-summary">
            <img
              class="withdraw-history-icon"
              :src="String(item.status) === '2' ? '/westermedia333/history-success.png' : String(item.status) === '3' ? '/westermedia333/history-rejected.png' : '/westermedia333/withdraw-history.png'"
              alt=""
            />
            <div class="withdraw-history-copy">
              <div class="withdraw-history-label">
                <b>{{ $t("das.page.withdraw") }}</b>
                <span>{{ $t(statusLabel(item.status)) }}</span>
              </div>
              <small
                >{{ $t("das.deposit.reference") }}
                {{ item.orderNumber || item.id }}</small
              >
            </div>
            <div class="withdraw-history-meta">
              <span
                ><strong>${{ money(item.netAmount || item.amount) }}</strong
                ><small>USD</small></span
              >
              <time>{{ formatDateTime(item.createTimeTimestamp) }}</time>
            </div>
          </div>
          <aside v-if="String(item.status) === '3' && rejectionReason(item)" class="history-rejection">
            <h3><img src="/westermedia333/history-verification.png" alt="" />{{ $t('das.wester.securityVerification') }}</h3>
            <p>{{ rejectionReason(item) }}</p>
          </aside>
        </article>
      </van-list>
      <p class="withdraw-history-copyright">
        {{ $t("das.common.copyright") }}
      </p>
    </section>
  </main>
</template>

<script setup>
import ReferenceLoading from "@/components/ReferenceLoading.vue";
import { reactive, ref } from "vue";
import { getWithdrawals } from "@/api/apis";
import DasPageHeader from "@/components/DasPageHeader.vue";
import { formatDateTime } from "@/util/times";
const tabs = [
    { status: "2", label: "das.withdraw.successful" },
    { status: "1", label: "das.records.pending" },
    { status: "3", label: "das.withdraw.rejected" },
  ],
  active = ref("2"),
  items = ref([]),
  loading = ref(false),
  finished = ref(false),
  query = reactive({ pageNum: 1, pageSize: 10, status: "2" });
const money = (v) =>
    Number(v || 0).toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }),
  statusLabel = (s) =>
    String(s) === "2"
      ? "das.withdraw.successful"
      : String(s) === "3"
        ? "das.withdraw.rejected"
        : "das.records.pending",
  rejectionReason = (item) =>
    item.rejectReason ||
    item.rejectionReason ||
    item.rejectedReason ||
    item.failureReason ||
    item.failReason ||
    item.reason ||
    item.remark ||
    item.remarks ||
    "";
const load = async () => {
  if (finished.value) return;
  loading.value = true;
  try {
    const r = await getWithdrawals(query),
      rows = r.rows || [];
    items.value.push(...rows);
    finished.value = rows.length < query.pageSize;
    if (!finished.value) query.pageNum++;
  } finally {
    loading.value = false;
  }
};
const switchTab = (status) => {
  active.value = status;
  query.status = status;
  query.pageNum = 1;
  items.value = [];
  finished.value = false;
  load();
};
</script>
