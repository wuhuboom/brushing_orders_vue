<template>
<img
    :src="name === 'back'
      ? '/westermedia333/back.png'
      : ['deposit', 'withdraw'].includes(name)
        ? `/westermedia333/${name}.png`
        : name === 'records' && active
          ? '/westermedia333/nav-records-active.svg'
          : `/westermedia333/nav-${name}${active ? '-active' : ''}.png`"
    alt=""
    aria-hidden="true"
    draggable="false"
  />
</template>

<script setup>
defineProps({
  name: { type: String, required: true },
  active: Boolean,
});
</script>
