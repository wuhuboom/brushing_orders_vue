<template>
  <main class="das-page profile-page">
    <HeaderTop />
    <section class="profile-heading">
      <button
        class="profile-back"
        type="button"
        :aria-label="$t('das.common.back')"
        @click="safeBack(router, '/')"
      >
        <img class="poetic-back-arrow" src="/westermedia333/back.png" alt="" />
      </button>
      <h2>{{ $t("das.design.profile") }}</h2>
    </section>
    <div class="wm-page-scroll">
      <div class="profile-main">
        <div class="poetic-profile-identity">
          <section class="profile-avatar-block">
            <AvatarUpload
              @updated="
                userInfo = $event;
                avatarFailed = false;
              "
            >
              <template #default="{ open, uploading }">
                <button
                  class="my-profile-avatar profile-avatar"
                  :class="{ 'profile-avatar--design': avatar === avatarFallback }"
                  type="button"
                  :disabled="uploading"
                  @click="open"
                >
                  <ProfileAvatar
                    :src="avatar"
                    alt=""
                    @error="avatarFailed = true"
                  /></button
                ><button
                  class="profile-edit-image"
                  type="button"
                  :disabled="uploading"
                  @click="open"
                >
                  <span>{{
                    $t(
                      uploading
                        ? "das.common.loading"
                        : "das.profile.changeAvatar",
                    )
                  }}</span>
                  <img src="/westermedia333/camera.png" alt="" />
                </button>
              </template>
            </AvatarUpload>
          </section>
          <section class="profile-card">
            <div class="profile-card__hello">
              <span>{{ $t("das.profile.hello") }},</span
              ><strong
                >{{ displayName
                }}<img
                  class="profile-name-check"
                  src="/westermedia333/verified.png"
                  alt=""
              /></strong>
            </div>
            <p class="profile-member-label">{{ $t('das.design.premiumMember') }}</p>
            <button
              class="wester-profile-settings"
              type="button"
              :aria-label="$t('das.page.accountInfo')"
              @click="safePush(router, '/profileItem')"
            >
              <img src="/westermedia333/profile-settings.png" alt="" />
            </button>
            <div class="profile-card__vip">
              <img src="/westermedia333/profile-vip-star.png" alt="" /><strong
                >VIP {{ currentLevelNumber }}</strong
              >
            </div>
          </section>
          <div class="profile-referral-inline">
            <span>{{ $t("das.profile.referralCode") }}</span>
            <div class="profile-referral-inline__value">
              <b>{{ userInfo.inviteCode || "—" }}</b
              ><button
                v-if="userInfo.inviteCode"
                type="button"
                :aria-label="$t('das.profile.copyReferral')"
                @click="copyReferralCode"
              >
                <img src="/westermedia333/copy-invite.png" alt="" />
                <span>{{ $t("das.profile.copyReferral") }}</span>
              </button>
            </div>
          </div>
        </div>
        <section class="poetic-profile-balance">
          <div class="profile-stats">
            <div class="profile-stat">
              <span
                >{{ $t("das.profile.totalBalance") }}
                <PoeticGlyph name="eye" /></span
              ><strong>{{
                money(userInfo.totalBalance ?? userInfo.balance)
              }}</strong>
            </div>
            <div class="profile-stat">
              <span>{{ $t("das.profile.todayProfit") }} <small class="profile-stat__currency">(USD)</small></span
              ><strong>{{ money(userInfo.commission) }}</strong>
            </div>
            <div class="profile-stat">
              <span>{{ $t("das.product.totalCommission") }} <small class="profile-stat__currency">(USD)</small></span
              ><strong>{{
                money(userInfo.totalCommission ?? userInfo.totalProfit)
              }}</strong>
            </div>
          </div>
          <div class="poetic-profile-finance">
            <button
              v-for="item in sections[0].items"
              :key="item.path"
              type="button"
              @click="openMenuItem(item)"
            >
              <img
                class="wester-finance-icon"
                :src="item.path === '/deposit' ? '/westermedia333/deposit.png' : '/westermedia333/withdraw.png'"
                alt=""
              />
              <span>{{ $t(item.label) }}</span>
            </button>
          </div>
        </section>
        <h2 class="poetic-section-title">{{ $t("das.wester.ecosystemServices") }}<small>{{ $t('das.design.features', { count: 4 }) }}</small></h2>
        <section class="psy-profile-shortcuts">
          <details ref="ratingDetails" class="wester-profile-rating">
            <summary>
              <img src="/westermedia333/certificate-shortcut.png" alt="" />
              <span>{{ $t("das.wester.rating") }}</span>
            </summary>
            <div class="profile-credit">
              <span>{{ $t("das.profile.credit") }}:</span
              ><i><b :style="{ width: creditPercent + '%' }"></b></i
              ><strong>{{ creditLabel }}<small>/100</small></strong>
              <div class="poetic-credit-detail">
                <PoeticGlyph name="shield" />
                <div>
                  <b>VIP {{ currentLevelNumber }}</b
                  ><span
                    v-if="currentLevel.description"
                    v-html="currentLevel.description"
                  ></span
                  ><span v-else
                    >{{ $t("das.profile.credit") }}: {{ creditLabel }}%</span
                  >
                </div>
              </div>
              <div class="profile-credit__scale" aria-hidden="true">
                <span>0</span><span>50</span><span>85</span><span>100</span>
              </div>
            </div>
          </details>
          <button
            v-for="item in [
              { label: 'das.page.vip', icon: 'vipcenter', path: '/vips' },
              { label: 'das.home.terms', icon: 'terms', path: '/clause' },
              { label: 'das.home.faqs', icon: 'faq', path: '/faqs' },
              { label: 'das.page.activities', icon: 'activity', path: '/event' },
              {
                label: 'das.home.certificate',
                icon: 'certificate',
                path: '/cert',
              },
              { label: 'das.wester.desk', icon: 'wester-support', path: '/contact' },
              { label: 'das.page.about', icon: 'about', path: '/about' },
            ]"
            :key="item.path"
            type="button"
            :disabled="item.path === '/cert' && certificateRequestPending"
            :aria-busy="item.path === '/cert' && certificateRequestPending"
            @click="openMenuItem(item)"
          >
            <span
              v-if="item.path === '/cert' && certificateRequestPending"
              class="certificate-shortcut__loading"
              aria-hidden="true"
            >
              <VanLoading size="24px" color="currentColor" />
            </span>
            <DasIcon v-else :name="item.icon" />
            <span>{{
              $t(
                item.path === "/cert" && certificateRequestPending
                  ? "das.common.loading"
                  : item.path === '/about' ? 'das.design.staking' : item.label,
              )
            }}</span>
            <small v-if="['/about','/contact','/faqs','/clause'].includes(item.path)" class="profile-module-description">{{ $t('das.design.moduleDescription.' + (item.path === '/about' ? 'about' : item.path === '/contact' ? 'contact' : item.path === '/faqs' ? 'faqs' : 'terms')) }}</small>
          </button>
          <h2 class="profile-modules-title">{{ $t('das.design.platformModules') }}</h2>
        </section>
        <section class="profile-section">
          <h2>{{ $t("das.wester.securityPreferences") }}</h2>
          <div class="profile-menu">
            <button
              v-for="item in [...sections[1].items, ...sections[2].items].filter(item => item.path !== '/account/logout')"
              :key="item.label"
              class="profile-menu__row"
              type="button"
              @click="openMenuItem(item)"
            >
              <span class="profile-menu__icon"><DasIcon :name="item.icon" /></span
              ><b>{{ $t(item.label) }}</b
              ><span v-if="item.path === '/setting/language'" class="wester-profile-language">{{ currentLanguage }}</span
              ><img
                class="profile-menu__arrow"
                src="/westermedia333/chevron.png"
                alt=""
              />
            </button>
          </div>
        </section>
        <button
          v-for="item in sections[2].items.filter(item => item.path === '/account/logout')"
          :key="item.label"
          class="profile-menu__row profile-menu__row--logout profile-logout-button"
          type="button"
          @click="openMenuItem(item)"
        >
          <span class="profile-menu__icon"><DasIcon :name="item.icon" /></span>
          <b>{{ $t(item.label) }}</b>
        </button>
        <footer class="profile-footer">{{ $t("das.common.copyright") }} {{ $t('das.design.signature') }}</footer>
      </div>
    </div>
    <WithdrawalPasswordDialog
      ref="withdrawalPasswordDialog"
      @verified="openWithdrawalAccounts"
    />
    <van-dialog
      v-model:show="certificateDialogVisible"
      class="certificate-access-dialog"
      overlay-class="certificate-access-overlay"
      teleport="body"
      aria-labelledby="certificate-access-title"
      aria-describedby="certificate-access-message"
      :show-confirm-button="false"
      close-on-click-overlay
      @keydown.esc="certificateDialogVisible = false"
    >
      <div class="certificate-access">
        <button
          class="certificate-access__close"
          type="button"
          :aria-label="$t('das.common.close')"
          @click="certificateDialogVisible = false"
        >
          <img src="/westermedia333/close.png" alt="" />
        </button>
        <div class="certificate-access__icon" aria-hidden="true">
          <DasIcon name="certificate" />
        </div>
        <h2 id="certificate-access-title">{{ $t("das.page.certificate") }}</h2>
        <p id="certificate-access-message">{{ certificateMessage }}</p>
        <button
          class="certificate-access__confirm"
          type="button"
          @click="certificateDialogVisible = false"
        >
          {{ $t("das.common.confirm") }}
        </button>
      </div>
    </van-dialog>
  </main>
</template>

<script setup>
import PoeticGlyph from "@/components/PoeticGlyph.vue";
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { Loading as VanLoading, showToast } from "vant";
import { useRouter } from "vue-router";
import { useI18n } from "vue-i18n";
import { useUserStore } from "@/store/modules/user";
import { getCertificateConfig, getLevel, userGetInfo } from "@/api/apis";
import DasIcon from "@/components/DasIcon.vue";
import { LANGS } from "@/config/lang";
import { useCommonStore } from "@/store/modules/common";
import { copyText } from "@/utils/copyText";
import HeaderTop from "@/components/HeaderTop.vue";
import ProfileAvatar from "@/components/ProfileAvatar.vue";
import AvatarUpload from "@/components/AvatarUpload.vue";
import WithdrawalPasswordDialog from "@/components/WithdrawalPasswordDialog.vue";
import { setWithdrawalCredential } from "@/utils/withdrawalCredential";
import { safeBack, safePush } from "@/utils/navigation";
import { defaultAvatarForUser, resolveProfileImageUrl } from "@/utils/avatar";
import { memberLevelMatchesUser } from "@/utils/memberLevel";
import avatarFallback from "/westermedia333/avatar-male.png";
import femaleAvatarFallback from "/westermedia333/avatar-female.png";

const router = useRouter();
const { t: tCopy } = useI18n();
const store = useUserStore();
const userInfo = ref(store.userInfo || {});
const base = window.g?.VITE_API_IMG_URL || "";
const avatarFailed = ref(false);
const ratingDetails = ref(null);
const withdrawalPasswordDialog = ref(null);
const certificateRequestPending = ref(false);
const certificateDialogVisible = ref(false);
const certificateMessage = ref("");
const levels = ref([]);

const defaultAvatar = computed(() =>
  defaultAvatarForUser(userInfo.value, {
    male: avatarFallback,
    female: femaleAvatarFallback,
  }),
);
const avatar = computed(() => {
  if (avatarFailed.value) return defaultAvatar.value;
  return (
    resolveProfileImageUrl(userInfo.value.avatar, base) || defaultAvatar.value
  );
});

const displayName = computed(() => userInfo.value.username || "—");
const currentLevel = computed(
  () =>
    levels.value.find((level) =>
      memberLevelMatchesUser(level, userInfo.value),
    ) ||
    userInfo.value.userLevel ||
    userInfo.value.memberLevel ||
    {},
);
const currentLevelNumber = computed(() => {
  const value = Number(
    currentLevel.value.level ??
      userInfo.value.userLevel?.level ??
      userInfo.value.levelId ??
      1,
  );
  return Number.isFinite(value) && value > 0 ? value : 1;
});
const money = (value) =>
  Number(value || 0).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const creditPercent = computed(() => {
  const value = Number(userInfo.value.creditScore);
  if (!Number.isFinite(value)) return 0;
  return Math.min(100, Math.max(0, value));
});
const creditLabel = computed(() => {
  const value = creditPercent.value;
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
});

const closeRatingOnOutsideClick = (event) => {
  const details = ratingDetails.value;
  if (details?.open && !event.composedPath().includes(details)) {
    details.open = false;
  }
};

const commonStore = useCommonStore();
const currentLanguage = computed(() => {
  const code = commonStore.clientLang;
  if (code === "en") return "English (US)";
  return LANGS.find((item) => item.code === code)?.name || code?.toUpperCase() || "";
});

const copyReferralCode = async () => {
  const value = String(userInfo.value.inviteCode || "").trim();
  if (!value) return;
  try {
    await copyText(value);
    showToast(tCopy("das.profile.copySuccess"));
  } catch (_) {
    showToast(tCopy("das.profile.copyFailed"));
  }
};

const sections = [
  {
    title: "das.profileGroups.financial",
    items: [
      {
        label: "das.page.deposit",
        icon: "profile-deposit",
        tone: "sage",
        path: "/deposit",
      },
      {
        label: "das.page.withdraw",
        icon: "profile-withdraw",
        tone: "coral",
        path: "/withdraw",
      },
    ],
  },
  {
    title: "das.profileGroups.profile",
    items: [
      {
        label: "das.page.accountInfo",
        icon: "user",
        tone: "sage",
        path: "/profileItem",
      },
      {
        label: "das.profileGroups.bindWallet",
        icon: "wallet",
        tone: "coral",
        path: "/paymentMethods",
      },
    ],
  },
  {
    title: "das.profileGroups.other",
    items: [
      {
        label: "das.page.notifications",
        icon: "bell",
        tone: "cream",
        path: "/notice",
      },
      {
        label: "das.page.language",
        icon: "globe",
        tone: "coral",
        path: "/setting/language",
      },
      {
        label: "das.profile.logout",
        icon: "logout",
        tone: "grey",
        path: "/account/logout",
      },
    ],
  },
];

const openMenuItem = async (item) => {
  if (item.path === "/cert") {
    if (certificateRequestPending.value) return;
    certificateRequestPending.value = true;
    const currentPath = router.currentRoute.value.fullPath;
    let config = {};
    try {
      config = (await getCertificateConfig()).data || {};
    } catch (_) {
      if (router.currentRoute.value.fullPath === currentPath) {
        showToast(tCopy("das.common.requestFailed"));
      }
      return;
    } finally {
      certificateRequestPending.value = false;
    }
    if (router.currentRoute.value.fullPath !== currentPath) return;
    if (
      [1, "1"].includes(config.certificateSwitch) &&
      typeof config.certificateTip === "string" &&
      config.certificateTip.trim()
    ) {
      certificateMessage.value = config.certificateTip;
      certificateDialogVisible.value = true;
      return;
    }
    if (![0, "0"].includes(config.certificateSwitch)) {
      showToast(tCopy("das.common.requestFailed"));
      return;
    }
  }
  if (item.path === "/paymentMethods") {
    withdrawalPasswordDialog.value?.open();
    return;
  }
  safePush(router, item.path);
};

const openWithdrawalAccounts = (token) => {
  setWithdrawalCredential(token);
  safePush(router, "/paymentMethods");
};

onMounted(async () => {
  document.addEventListener("click", closeRatingOnOutsideClick, true);
  const [userResult, levelResult] = await Promise.allSettled([
    userGetInfo(),
    getLevel(),
  ]);
  if (userResult.status === "fulfilled") {
    userInfo.value = userResult.value.data || {};
    avatarFailed.value = false;
    store.setUserInfo(userInfo.value);
  }
  if (levelResult.status === "fulfilled") {
    levels.value = levelResult.value.data || [];
  }
});
onBeforeUnmount(() => {
  document.removeEventListener("click", closeRatingOnOutsideClick, true);
});
</script>

<style scoped>
.certificate-shortcut__loading {
  display: grid;
  width: 31px;
  height: 31px;
  place-items: center;
  color: #716958;
}
:global(.van-overlay.certificate-access-overlay) {
  background: rgb(0 0 0 / 65%);
}
:global(.van-dialog.certificate-access-dialog) {
  top: 50%;
  width: min(340px, calc(100vw - 48px));
  border: 1px solid #474743;
  border-radius: 8px !important;
  background: #343433;
  color: #fff;
  font-family: Design500, Arial, "PingFang SC", sans-serif;
}
.certificate-access {
  position: relative;
  box-sizing: border-box;
  max-height: calc(100dvh - 48px);
  padding: 28px 22px 20px;
  overflow-y: auto;
  text-align: center;
}
.certificate-access__close {
  position: absolute;
  top: 10px;
  right: 10px;
  display: grid;
  width: 28px;
  height: 28px;
  place-items: center;
  border: 0;
  border-radius: 6px;
  background: #262625;
  color: #d5d4d0;
  cursor: pointer;
}
.certificate-access__icon {
  display: grid;
  width: 54px;
  height: 54px;
  margin: 0 auto 16px;
  place-items: center;
  border: 1px solid #e7deca;
  border-radius: 8px;
  background: #faf7ef;
}
.certificate-access__icon img {
  width: 32px;
  height: 32px;
}
.certificate-access h2 {
  margin: 0 0 12px;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.3;
}
.certificate-access p {
  max-height: min(32vh, 224px);
  margin: 0 0 22px;
  overflow-y: auto;
  color: #c7c7c2;
  font-size: 13px;
  line-height: 1.8;
  overflow-wrap: anywhere;
  white-space: pre-wrap;
}
.certificate-access__confirm {
  width: 100%;
  min-height: 40px;
  padding: 10px 16px;
  border: 0;
  border-radius: 10px;
  background: #fff;
  color: #111;
  font-size: 13px;
  font-weight: 600;
  text-transform: uppercase;
  cursor: pointer;
}
.certificate-access__confirm:hover {
  background: #f0eee7;
}
.certificate-access button:focus-visible {
  outline: 2px solid #ffb29d;
  outline-offset: 3px;
}
</style>
