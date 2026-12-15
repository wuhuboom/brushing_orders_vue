<template>
  <img
    class="poetic-glyph"
    :src="icons[name] || icons.chevron"
    alt=""
    aria-hidden="true"
    draggable="false"
  />
</template>
<script setup>
defineProps({ name: String });
const icons = {
  lock: "/westermedia333/lock.png",
  key: "/westermedia333/key.png",
  pin: "/westermedia333/fund-password.png",
  shield: "/westermedia333/shield.png",
  user: "/westermedia333/account.png",
  camera: "/westermedia333/camera.png",
  chevron: "/westermedia333/chevron.png",
  arrow: "/westermedia333/order-arrow.png",
  incoming: "/westermedia333/withdraw.png",
  history: "/westermedia333/history.png",
  copy: "/westermedia333/copy-order.png",
  eye: "/westermedia333/balance-eye.png",
  support: "/westermedia333/support.png",
  exit: "/westermedia333/logout-dialog.png",
};
</script>
