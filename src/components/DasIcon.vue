<template>
  <img
    class="das-icon"
    :src="iconSource"
    alt=""
    aria-hidden="true"
    draggable="false"
  />
</template>

<script setup>
import { computed } from "vue";
import about from "/westermedia333/about-shortcut.png";
import activity from "/westermedia333/activity-shortcut.png";
import ai from "/westermedia333/about-shortcut.png";
import bell from "/westermedia333/notices.png";
import certificate from "/westermedia333/certificate-shortcut.png";
import creative from "/westermedia333/activity-shortcut.png";
import deposit from "/westermedia333/deposit.png";
import faq from "/westermedia333/faq-shortcut.png";
import globe from "/westermedia333/language.png";
import intelligence from "/westermedia333/about-shortcut.png";
import income from "/westermedia333/about-shortcut.png";
import vipcenter from "/westermedia333/vip-shortcut.png";
import logout from "/westermedia333/logout.png";
import media from "/westermedia333/about-shortcut.png";
import retention from "/westermedia333/about-shortcut.png";
import retention1 from "/westermedia333/about-shortcut.png";
import terms from "/westermedia333/terms-shortcut.png";
import user from "/westermedia333/account.png";
import vipAccent from "/westermedia333/vip-shortcut.png";
import vip from "/westermedia333/vip-shortcut.png";
import wallet from "/westermedia333/wallet.png";
import withdraw from "/westermedia333/withdraw.png";
import profileDeposit from "/westermedia333/deposit.png";
import profileWithdraw from "/westermedia333/withdraw.png";

const props = defineProps({
  name: { type: String, required: true },
});

const iconMap = {
  about,
  activity,
  ai,
  bell,
  certificate,
  creative,
  deposit,
  faq,
  globe,
  intelligence,
  vipcenter,
  income,
  logout,
  media,
  retention,
  retention1,
  terms,
  user,
  "vip-accent": vipAccent,
  vip,
  wallet,
  withdraw,
  "wester-support": "/westermedia333/support-shortcut.png",
  "profile-deposit": profileDeposit,
  "profile-withdraw": profileWithdraw,
};

const iconSource = computed(() => iconMap[props.name] || iconMap.about || "");
</script>
