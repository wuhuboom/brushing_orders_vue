<template>
<div>
<header class="ms-header  " :class="{ 'is-scrolled': scrolled || menuOpen, 'is-hidden': hidden &amp;&amp; !menuOpen }">
<nav class="ms-wrap ms-header__bar" aria-label="Main navigation">
<a class="ms-brand" href="#">
<svg width="34" height="34" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<path d="M32 62 C32 48 30 36 26 24 C24 16 28 10 32 6" stroke="#6B7A5A" stroke-width="1.6" stroke-linecap="round" fill="none">
</path>
<path d="M30 22 C22 18 16 10 14 4 C20 4 28 8 32 16 C32 18 31 20 30 22 Z" fill="#A6B49A">
</path>
<path d="M32 32 C40 30 50 22 54 12 C46 12 38 16 33 26 C32 28 32 30 32 32 Z" fill="#D6C29A">
</path>
<path d="M30 44 C20 42 12 36 8 28 C16 28 26 32 32 40 C31 42 31 43 30 44 Z" fill="#A6B49A">
</path>
</svg>
<span>
<span class="ms-brand__name">MADDOXSITES</span>
<span class="ms-brand__tag">We lift up businesses to lift up people.</span>
</span>
</a>
<div class="ms-nav">
<a class="ms-nav__link" aria-current="page" href="#">Home</a>
<a class="ms-nav__link" href="#">About</a>
<a class="ms-nav__link" href="#">Services</a>
<a class="ms-nav__link" href="#">Work</a>
<a class="ms-nav__link" href="#">Reviews</a>
<a class="ms-nav__link" href="#">Blog</a>
<a class="ms-nav__link" href="#">Contact</a>
<a class="ms-btn ms-btn--sm" style="margin-left: 0.75rem;" href="#">Start a project<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right" aria-hidden="true">
<path d="M5 12h14">
</path>
<path d="m12 5 7 7-7 7">
</path>
</svg>
</a>
</div>
<button type="button" class="ms-burger" aria-controls="ms-mobile-menu" ref="burger" data-local-action="" @click="toggleMenu" :aria-expanded="String(menuOpen)" :aria-label="menuOpen ? 'Close menu' : 'Open menu'">
<span>
</span>
<span>
</span>
</button>
</nav>
</header>
<div id="ms-mobile-menu" class="ms-menu" role="dialog" aria-modal="true" aria-label="Site menu" :class="{ 'is-open': menuOpen }" :aria-hidden="String(!menuOpen)" ref="menu">
<nav class="ms-menu__list" aria-label="Mobile navigation">
<a class="ms-menu__link" aria-current="page" style="--i: 0;" href="#" :tabindex="menuOpen ? 0 : -1">
<small>01</small>Home</a>
<a class="ms-menu__link" style="--i: 1;" href="#" :tabindex="menuOpen ? 0 : -1">
<small>02</small>About</a>
<a class="ms-menu__link" style="--i: 2;" href="#" :tabindex="menuOpen ? 0 : -1">
<small>03</small>Services</a>
<a class="ms-menu__link" style="--i: 3;" href="#" :tabindex="menuOpen ? 0 : -1">
<small>04</small>Work</a>
<a class="ms-menu__link" style="--i: 4;" href="#" :tabindex="menuOpen ? 0 : -1">
<small>05</small>Reviews</a>
<a class="ms-menu__link" style="--i: 5;" href="#" :tabindex="menuOpen ? 0 : -1">
<small>06</small>Blog</a>
<a class="ms-menu__link" style="--i: 6;" href="#" :tabindex="menuOpen ? 0 : -1">
<small>07</small>Contact</a>
</nav>
<div class="ms-menu__foot">
<a class="ms-btn" href="#" :tabindex="menuOpen ? 0 : -1">Start a project<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right" aria-hidden="true">
<path d="M5 12h14">
</path>
<path d="m12 5 7 7-7 7">
</path>
</svg>
</a>
<div class="ms-menu__contact">
<a href="#" v-if="contact.phone" :tabindex="menuOpen ? 0 : -1">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-phone" aria-hidden="true" style="display: inline; width: 16px; height: 16px; margin-right: 6px; vertical-align: -3px;">
<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z">
</path>
</svg>{{ contact.phone }}</a>
<a href="#" v-if="contact.email" :tabindex="menuOpen ? 0 : -1">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail" aria-hidden="true" style="display: inline; width: 16px; height: 16px; margin-right: 6px; vertical-align: -3px;">
<rect width="20" height="16" x="2" y="4" rx="2">
</rect>
<path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7">
</path>
</svg>{{ contact.email }}</a>
</div>
</div>
</div>
</div>
</template>

<script>
export default {
  name: "HomeHeader",
  props: { contact: { type: Object, required: true } },
  data: () => ({ menuOpen: false, scrolled: false, hidden: false }),
  mounted() {
    this.lastScroll = window.scrollY;
    this.scrollFrame = 0;
    this.savedOverflow = document.body.style.overflow;
    this.onScroll();
    window.addEventListener("scroll", this.scheduleScroll, { passive: true });
    document.addEventListener("keydown", this.onKeydown);
  },
  beforeDestroy() {
    window.removeEventListener("scroll", this.scheduleScroll);
    document.removeEventListener("keydown", this.onKeydown);
    cancelAnimationFrame(this.scrollFrame);
    clearTimeout(this.focusTimer);
    document.body.style.overflow = this.savedOverflow;
  },
  methods: {
    scheduleScroll() { if (!this.scrollFrame) this.scrollFrame = requestAnimationFrame(this.onScroll); },
    onScroll() {
      const y = window.scrollY;
      this.scrolled = y > 24;
      if (y > 320 && y > this.lastScroll + 4) this.hidden = true;
      else if (y < this.lastScroll - 4 || y <= 320) this.hidden = false;
      this.lastScroll = y;
      this.scrollFrame = 0;
    },
    toggleMenu() {
      this.menuOpen = !this.menuOpen;
      clearTimeout(this.focusTimer);
      document.body.style.overflow = this.menuOpen ? "hidden" : this.savedOverflow;
      if (this.menuOpen) this.focusTimer = setTimeout(() => this.$refs.menu.querySelector("a").focus({ preventScroll: true }), 250);
      else this.$refs.burger.focus({ preventScroll: true });
    },
    onKeydown(event) { if (event.key === "Escape" && this.menuOpen) this.toggleMenu(); },
  },
};
</script>
