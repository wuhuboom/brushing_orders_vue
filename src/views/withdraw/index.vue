<template>
  <main class="das-page withdraw-design-page">
    <DasPageHeader title-key="das.page.withdraw"
      ><template #actions>
        <button
          class="withdraw-history"
          type="button"
          :aria-label="$t('das.withdraw.history')"
          @click="safePush(router, '/withdrawRecords')"
        >
          <img src="/westermedia333/history.png" alt="" /><span>{{
            $t("das.withdraw.history")
          }}</span>
        </button></template
      ></DasPageHeader
    >
    <form
      class="withdraw-content"
      novalidate
      @invalid.capture.prevent
      @submit.prevent="send"
    >
      <section class="withdraw-balance-card">
        <h2>{{ $t("das.profile.totalBalance") }}</h2>
        <div class="withdraw-total">
          <strong>{{ money(user.totalBalance || user.balance) }}</strong
          ><span>USD</span>
        </div>
        <p>{{ $t("das.design.settlement") }}</p>
        <section class="withdraw-summary-card">
          <p class="withdraw-summary-row">
            <span><img src="/westermedia333/withdraw-available.png" alt="" />{{ $t("das.design.available") }}</span>
            <strong>{{ money(user.balance) }} <small>USD</small></strong>
          </p>
          <p class="withdraw-summary-row">
            <span><img src="/westermedia333/withdraw-frozen.png" alt="" />{{ $t("das.design.frozen") }}</span>
            <strong>{{ money(user.frozenBalance) }} <small>USD</small></strong>
          </p>
        </section>
      </section>
      <section class="withdraw-form-section">
        <h2>{{ $t("das.withdraw.withdrawAmount") }}</h2>
        <div class="withdraw-form-field withdraw-form-field--select">
          <span>{{ $t("das.form.selectAccount") }}</span>
          <DasSelect
            v-if="accounts.length"
            v-model="form.withdrawalAccountId"
            :options="accounts"
            value-key="id"
            :get-label="accountName"
            :aria-label="$t('das.form.selectAccount')"
            :placeholder="$t('das.form.selectAccount')"
          />
          <button
            v-else-if="!accounts.length"
            class="withdraw-design-add-account"
            type="button"
            @click="safePush(router, '/paymentMethods')"
          >
            {{ $t("das.form.addAccount") }}
          </button>
        </div>
        <label class="withdraw-form-field withdraw-form-field--amount">
          <span>{{ $t("das.withdraw.withdrawAmount") }}</span>
          <div class="withdraw-amount-row">
            <span aria-hidden="true">$</span>
            <input
              v-model.number="form.amount"
              type="number"
              min="0"
              step="0.01"
              placeholder="0.00"
            />
            <button
              type="button"
              class="withdraw-all-btn"
              @click="form.amount = Number(user.balance || 0)"
            >
              {{ $t("das.withdraw.allBalance") }}
            </button>
          </div>
          <span class="poetic-withdraw-available">
            {{ $t("das.withdraw.availableAmount") }}:
            {{ money(user.balance) }} USD
          </span>
        </label>
        <label class="withdraw-form-field withdraw-form-field--password">
          <span
            >{{ $t("das.auth.tradePassword")
            }}<button type="button" @click="safePush(router, '/contact')">
              {{ $t("das.auth.forgot") }}
            </button></span
          >
          <div class="withdraw-password-row">
            <PoeticGlyph name="lock" />
            <input
              v-model="form.tradePassword"
              :type="tradePasswordVisible ? 'text' : 'password'"
              placeholder="********"
            />
            <button
              class="withdraw-eye-btn"
              type="button"
              :aria-pressed="tradePasswordVisible"
              @click="tradePasswordVisible = !tradePasswordVisible"
            >
              <ReferenceEye :visible="tradePasswordVisible" />
            </button>
          </div>
        </label>

        <button class="withdraw-submit" type="submit">
          {{ $t("das.wester.confirmWithdraw")
          }}<img src="/westermedia333/order-arrow.png" alt="" />
        </button>
      </section>
      <aside class="psy-withdraw-reminder">
                <img src="/westermedia333/withdraw-note.png" alt="" /><b>{{
          $t("das.contact.operatingHours")
        }}</b>
        <p>{{ workHours || "—" }}</p>
      </aside>
      <p class="withdraw-design-copyright">
        {{ $t("das.common.copyright") }}
      </p>
    </form>
  </main>
</template>

<script setup>
import PoeticGlyph from "@/components/PoeticGlyph.vue";
import ReferenceEye from "@/components/ReferenceEye.vue";
import { onMounted, reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { useI18n } from "vue-i18n";
import { showSuccessToast, showToast } from "vant";
import { withdrawal, getTradeConfig, getWithdrawalAccounts, userGetInfo } from "@/api/apis";
import DasPageHeader from "@/components/DasPageHeader.vue";
import DasSelect from "@/components/DasSelect.vue";
import { formatWorkTime } from "@/util/times";
import { safePush, safeReplace } from "@/utils/navigation";
const router = useRouter(),
  { t } = useI18n(),
  user = ref({}),
  accounts = ref([]),
  workHours = ref(""),
  tradePasswordVisible = ref(false),
  form = reactive({ amount: "", tradePassword: "", withdrawalAccountId: "" });
const money = (v) =>
    Number(v || 0).toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }),
  accountName = (a) =>
    a.accountName || a.walletName || a.bankName || a.account || String(a.id);
const send = async () => {
  if (!form.amount || !form.tradePassword)
    return showToast(t("das.auth.required"));
  const amount = Number(form.amount);
  const hasValidPrecision =
    Math.abs(amount * 100 - Math.round(amount * 100)) < 1e-8;
  if (!Number.isFinite(amount) || amount <= 0 || !hasValidPrecision)
    return showToast(t("das.withdraw.invalidAmount"));
  if (!form.withdrawalAccountId)
    return showToast(t("das.withdraw.accountRequired"));
  await withdrawal(form);
  showSuccessToast(t("das.withdraw.success"));
  safeReplace(router, "/withdrawRecords");
};
onMounted(async () => {
  const [u, a] = await Promise.all([userGetInfo(), getWithdrawalAccounts()]);
  user.value = u.data || {};
  accounts.value = a.data || [];
  form.withdrawalAccountId =
    accounts.value.find((x) => x.isDefault)?.id || accounts.value[0]?.id || "";
});
onMounted(async () => {
  try {
    const { data } = await getTradeConfig();
    const start = formatWorkTime(data?.workTimeStart);
    const end = formatWorkTime(data?.workTimeEnd);
    if (start && end) workHours.value = `${start}–${end}`;
  } catch {
    // The hours display is independent of the withdrawal form.
  }
});
</script>
