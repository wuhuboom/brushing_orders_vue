<template>
<footer class="ms-footer">
<svg class="ms-footer__mark" viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
<path d="M30 22 C22 18 16 10 14 4 C20 4 28 8 32 16 C32 18 31 20 30 22 Z">
</path>
<path d="M32 32 C40 30 50 22 54 12 C46 12 38 16 33 26 C32 28 32 30 32 32 Z">
</path>
<path d="M30 44 C20 42 12 36 8 28 C16 28 26 32 32 40 C31 42 31 43 30 44 Z">
</path>
</svg>
<div class="ms-wrap">
<div class="ms-footer__grid">
<div>
<a class="ms-brand" href="#">
<svg width="34" height="34" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<path d="M32 62 C32 48 30 36 26 24 C24 16 28 10 32 6" stroke="#D6C29A" stroke-width="1.6" stroke-linecap="round" fill="none">
</path>
<path d="M30 22 C22 18 16 10 14 4 C20 4 28 8 32 16 C32 18 31 20 30 22 Z" fill="#F3EDE4">
</path>
<path d="M32 32 C40 30 50 22 54 12 C46 12 38 16 33 26 C32 28 32 30 32 32 Z" fill="#D6C29A">
</path>
<path d="M30 44 C20 42 12 36 8 28 C16 28 26 32 32 40 C31 42 31 43 30 44 Z" fill="#F3EDE4">
</path>
</svg>
<span>
<span class="ms-brand__name" style="color: rgb(251, 248, 242);">MADDOXSITES</span>
<span class="ms-brand__tag" style="color: rgb(214, 207, 191);">We lift up businesses to lift up people.</span>
</span>
</a>
<p style="margin-top: 1.5rem; max-width: 26rem; line-height: 1.75; color: rgb(214, 207, 191);">Driven by excellence, integrity, and faith. We build professional websites and manage digital marketing to help small businesses grow online in Kentucky and nationwide.</p>
<div class="ms-footer__social">
<a rel="noopener noreferrer" aria-label="MaddoxSitesCo on Facebook" href="#">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-facebook" aria-hidden="true">
<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z">
</path>
</svg>
</a>
<a rel="noopener noreferrer" aria-label="MaddoxSitesCo on Instagram" href="#">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-instagram" aria-hidden="true">
<rect width="20" height="20" x="2" y="2" rx="5" ry="5">
</rect>
<path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z">
</path>
<line x1="17.5" x2="17.51" y1="6.5" y2="6.5">
</line>
</svg>
</a>
</div>
</div>
<nav aria-label="Footer navigation" class="ms-footer__links">
<h2>Explore</h2>
<ul>
<li>
<a href="#">Home</a>
</li>
<li>
<a href="#">About</a>
</li>
<li>
<a href="#">Services</a>
</li>
<li>
<a href="#">Our work</a>
</li>
<li>
<a href="#">Reviews</a>
</li>
<li>
<a href="#">Blog</a>
</li>
<li>
<a href="#">Contact</a>
</li>
<li>
<a href="#">Get started</a>
</li>
</ul>
</nav>
<nav aria-label="Service areas" class="ms-footer__links">
<h2>Service areas</h2>
<ul>
<li>
<a href="#">Lexington</a>
</li>
<li>
<a href="#">Nicholasville</a>
</li>
<li>
<a href="#">Wilmore</a>
</li>
<li>
<a href="#">Richmond</a>
</li>
<li>
<a href="#">Winchester</a>
</li>
<li>
<a href="#">Georgetown</a>
</li>
<li>
<a href="#">Frankfort</a>
</li>
<li>
<a href="#">Danville</a>
</li>
</ul>
</nav>
<div>
<h2>Contact</h2>
<ul style="gap: 1rem;">
<li v-if="contact.phone">
<a style="display: inline-flex; align-items: center; gap: 0.7rem;" href="#">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-phone" aria-hidden="true" style="width: 18px; height: 18px; color: rgb(233, 199, 156);">
<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z">
</path>
</svg>{{ contact.phone }}</a>
</li>
<li v-if="contact.email">
<a style="display: inline-flex; align-items: center; gap: 0.7rem; word-break: break-all;" href="#">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail" aria-hidden="true" style="width: 18px; height: 18px; color: rgb(233, 199, 156); flex: 0 0 auto;">
<rect width="20" height="16" x="2" y="4" rx="2">
</rect>
<path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7">
</path>
</svg>{{ contact.email }}</a>
</li>
<li v-if="contact.address" style="display: inline-flex; align-items: flex-start; gap: 0.7rem; color: rgb(214, 207, 191);">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-map-pin" aria-hidden="true" style="width: 18px; height: 18px; color: rgb(233, 199, 156); flex: 0 0 auto; margin-top: 3px;">
<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0">
</path>
<circle cx="12" cy="10" r="3">
</circle>
</svg>{{ contact.address }}</li>
</ul>
</div>
</div>
<div class="ms-footer__legal">
<p>© 2026 MaddoxSitesCo LLC. All rights reserved.</p>
<nav aria-label="Legal" class="ms-footer__links">
<a href="#">Privacy Policy</a>
<a href="#">Terms of Service</a>
</nav>
</div>
</div>
</footer>
</template>

<script>
export default { name: "HomeFooter", props: { contact: { type: Object, required: true } } };
</script>
