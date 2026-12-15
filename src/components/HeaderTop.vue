<template>
  <header class="das-header page-header">
    <button
      class="das-brand page-header__brand"
      type="button"
      aria-label="WesterMedia home"
      @click="safeReplace(router, '/')"
    >
      <img src="/westermedia333/logo.png" alt="WesterMedia" />
    </button>
    <div class="das-header__actions page-header__right">
      <button
        class="das-contact page-header__contact"
        type="button"
        @click="customer"
      >
        {{ $t("das.design.support") }}
      </button>
      <button
        class="das-avatar page-header__profile"
        :aria-label="$t('das.profile.myProfile')"
        type="button"
        @click="openMy"
      >
        <img :src="headerAvatar" @error="avatarFailed = true" alt="" />
        <span>{{ initials }}</span>
        <WesterIcon class="wester-nav-icon wester-nav-profile" name="profile" :active="onProfile" />
        <span class="wester-profile-label">{{ $t("das.profile.myProfile") }}</span>
      </button>
      <PoeticNavigation v-if="showNavigation" />
    </div>
  </header>
</template>

<script setup>
import PoeticNavigation from "@/components/PoeticNavigation.vue";
import WesterIcon from "@/components/WesterIcon.vue";
import { computed, ref, watch } from "vue";
import { useRouter } from "vue-router";
import { useUserStore } from "@/store/modules/user";
import { defaultAvatarForUser, resolveProfileImageUrl } from "@/utils/avatar";
import maleAvatar from "/westermedia333/avatar-male.png";
import femaleAvatar from "/westermedia333/avatar-female.png";
import {
  profileNavigationAction,
  safePush,
  safeReplace,
} from "@/utils/navigation";

defineProps({
  showNavigation: { type: Boolean, default: true },
});

const router = useRouter();
const onProfile = computed(() => ["/my", "/account/logout"].includes(router.currentRoute.value.path));
const userStore = useUserStore();
const avatarFailed = ref(false);
watch([() => userStore.token, () => userStore.userInfo?.avatar], () => {
  avatarFailed.value = false;
});
const headerAvatar = computed(() => {
  if (!userStore.token) return "/westermedia333/avatar-male.png";
  if (!avatarFailed.value) {
    const url = resolveProfileImageUrl(
      userStore.userInfo?.avatar,
      window.g?.VITE_API_IMG_URL || "",
    );
    if (url) return url;
  }
  return defaultAvatarForUser(userStore.userInfo, {
    male: maleAvatar,
    female: femaleAvatar,
  });
});
const initials = computed(() => {
  const name = userStore.userInfo?.username || "DL";
  return name
    .split(/[\s._-]+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
});
const customer = () => safePush(router, "/contact");
const openMy = () => {
  const currentPath = router.currentRoute.value.path;
  const previous = window.history.state?.back;
  const previousPath =
    typeof previous === "string" ? router.resolve(previous).path : "";
  const action = profileNavigationAction(currentPath, previousPath);

  if (action === "stay") return Promise.resolve(false);
  if (action === "back") {
    router.back();
    return Promise.resolve(true);
  }

  return action === "push"
    ? safePush(router, "/my")
    : safeReplace(router, "/my");
};
</script>
