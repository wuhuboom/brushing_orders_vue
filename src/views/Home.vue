<template>
<main class="ms-app-main">
<div class="ms-route">
<HomeHeader :contact="contact" />
<div class="ms-page">
<section class="ms-hero ms-grain" aria-labelledby="hero-title">
<svg class="ms-branch" viewBox="0 0 300 220" fill="none" aria-hidden="true" style="left: -5rem; bottom: -2.5rem; width: min(30vw, 320px); opacity: 0.35;">
<path d="M8 210 C70 170 120 140 180 90 C220 58 250 34 292 10" stroke="currentColor" stroke-width="1.4">
</path>
<path d="M70 172 C60 150 64 128 82 112 C90 134 86 156 70 172 Z" stroke="currentColor" stroke-width="1.2">
</path>
<path d="M120 138 C140 130 162 134 176 150 C154 158 134 154 120 138 Z" stroke="currentColor" stroke-width="1.2">
</path>
<path d="M160 104 C152 82 158 60 178 46 C184 70 178 90 160 104 Z" stroke="currentColor" stroke-width="1.2">
</path>
<path d="M212 70 C232 66 252 72 264 88 C242 94 224 88 212 70 Z" stroke="currentColor" stroke-width="1.2">
</path>
</svg>
<div class="ms-wrap ms-hero__grid">
<div>
<p class="ms-eyebrow ms-fade-up" style="--d: 80ms;">Web design · Wilmore, Kentucky</p>
<h1 id="hero-title" class="ms-display" style="margin-top: 1.5rem;">
<span class="ms-line">
<span style="--d: 150ms;">Websites that</span>
</span>
<span class="ms-line">
<span style="--d: 260ms;">bring in <em class="ms-gold-italic">business.</em>
</span>
</span>
</h1>
<p class="ms-lead ms-nudge" style="--d: 300ms; margin-top: 1.75rem;">Steward your business well. Start online. We design and hand-code fast, beautiful websites for small businesses across Kentucky, with local SEO built into every one.</p>
<div class="ms-hero__ctas ms-fade-up" style="--d: 650ms; margin-top: 2.25rem;">
<a class="ms-btn" href="#">Get your free website audit<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right" aria-hidden="true">
<path d="M5 12h14">
</path>
<path d="m12 5 7 7-7 7">
</path>
</svg>
</a>
<a class="ms-btn ms-btn--ghost" href="#">See our work</a>
</div>
<div class="ms-hero__proof ms-fade-up" style="--d: 800ms; margin-top: 2rem;">
<span>
<span class="ms-stars" aria-hidden="true">★★★★★</span> <b>5-star rated</b> on Google</span>
<span>
<b>From $899</b>, flat-rate</span>
<span>Most sites live in <b>2 to 4 weeks</b>
</span>
</div>
</div>
<div class="ms-show ms-fade-up" style="--d: 500ms;  " ref="showcase" @mouseenter="pauseShowcase" @mouseleave="resumeShowcase" @focusin="pauseShowcase" @focusout="resumeShowcase">
<div class="ms-show__ticks" role="group" aria-label="Choose a client site">
<button type="button" aria-label="Show Wilmore Scoops &amp; Slices" :aria-current="String(slide === 0)" data-local-action="" @click="slide = 0">
</button>
<button type="button" aria-label="Show McCoy-Tirey Masonry" :aria-current="String(slide === 1)" data-local-action="" @click="slide = 1">
</button>
<button type="button" aria-label="Show Blue Collar Concrete Coatings" :aria-current="String(slide === 2)" data-local-action="" @click="slide = 2">
</button>
<button type="button" aria-label="Show Conrad's Outdoor Solutions" :aria-current="String(slide === 3)" data-local-action="" @click="slide = 3">
</button>
<button type="button" aria-label="Show Garcia &amp; Son Construction" :aria-current="String(slide === 4)" data-local-action="" @click="slide = 4">
</button>
<button type="button" aria-label="Show Hey Bro Club" :aria-current="String(slide === 5)" data-local-action="" @click="slide = 5">
</button>
</div>
<div class="ms-browser">
<div class="ms-browser__bar" aria-hidden="true">
<span class="ms-browser__dots">
<i>
</i>
<i>
</i>
<i>
</i>
</span>
<span class="ms-browser__url">{{ currentProject.host }}</span>
</div>
<div class="ms-browser__screen">
<img width="1200" height="750" fetchpriority="high" decoding="async" src="maddox/work/scoops-d.svg" class="ms-shot" :class="{ 'is-active': slide === 0 }" :alt="slide === 0 ? projects[0].name + ' website, designed and built by MaddoxSites' : ''" :aria-hidden="slide !== 0 ? 'true' : null">
<img width="1200" height="750" decoding="async" src="maddox/work/mccoy-d.svg" class="ms-shot" :class="{ 'is-active': slide === 1 }" :alt="slide === 1 ? projects[1].name + ' website, designed and built by MaddoxSites' : ''" :aria-hidden="slide !== 1 ? 'true' : null">
<img width="1200" height="750" decoding="async" src="maddox/work/bluecollar-d.svg" class="ms-shot" :class="{ 'is-active': slide === 2 }" :alt="slide === 2 ? projects[2].name + ' website, designed and built by MaddoxSites' : ''" :aria-hidden="slide !== 2 ? 'true' : null">
<img width="1200" height="750" decoding="async" src="maddox/work/conrads-d.svg" class="ms-shot" :class="{ 'is-active': slide === 3 }" :alt="slide === 3 ? projects[3].name + ' website, designed and built by MaddoxSites' : ''" :aria-hidden="slide !== 3 ? 'true' : null">
<img width="1200" height="750" decoding="async" src="maddox/work/garcia-d.svg" class="ms-shot" :class="{ 'is-active': slide === 4 }" :alt="slide === 4 ? projects[4].name + ' website, designed and built by MaddoxSites' : ''" :aria-hidden="slide !== 4 ? 'true' : null">
<img width="1200" height="750" decoding="async" src="maddox/work/heybro-d.svg" class="ms-shot" :class="{ 'is-active': slide === 5 }" :alt="slide === 5 ? projects[5].name + ' website, designed and built by MaddoxSites' : ''" :aria-hidden="slide !== 5 ? 'true' : null">
</div>
</div>
<div class="ms-phone" aria-hidden="true">
<div class="ms-phone__screen">
<img alt="" width="300" height="650" decoding="async" src="maddox/work/scoops-m.svg" class="ms-shot" :class="{ 'is-active': slide === 0 }">
<img alt="" width="300" height="650" decoding="async" src="maddox/work/mccoy-m.svg" class="ms-shot" :class="{ 'is-active': slide === 1 }">
<img alt="" width="300" height="650" decoding="async" src="maddox/work/bluecollar-m.svg" class="ms-shot" :class="{ 'is-active': slide === 2 }">
<img alt="" width="300" height="650" decoding="async" src="maddox/work/conrads-m.svg" class="ms-shot" :class="{ 'is-active': slide === 3 }">
<img alt="" width="300" height="650" decoding="async" src="maddox/work/garcia-m.svg" class="ms-shot" :class="{ 'is-active': slide === 4 }">
<img alt="" width="300" height="650" decoding="async" src="maddox/work/heybro-m.svg" class="ms-shot" :class="{ 'is-active': slide === 5 }">
</div>
</div>
<p class="ms-show__caption" aria-live="polite">
<span class="ms-live-dot" aria-hidden="true">
</span>
<span>{{ currentProject.name }}</span>
<small>{{ currentProject.place }}</small>
</p>
</div>
</div>
</section>
<section class="ms-section" aria-labelledby="problem-title" style="background: var(--ms-paper);">
<div class="ms-wrap" style="display: grid; gap: clamp(3rem, 6vw, 5rem); align-items: center;">
<div class="ms-split" style="display: grid; gap: clamp(2.5rem, 6vw, 5rem); align-items: center;">
<div data-reveal="" class="">
<p class="ms-eyebrow">The problem</p>
<h2 id="problem-title" class="ms-h2" style="margin-top: 1.25rem;">Your business may be great. <span class="ms-italic">Your website should prove it.</span>
</h2>
<p class="ms-lead" style="margin-top: 1.5rem;">When a website looks outdated, loads slowly, or only lives on Facebook, people move on before they ever learn how good you are. A modern site turns that first glance into a phone call.</p>
<ul class="ms-checks">
<li>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check" aria-hidden="true">
<path d="M20 6 9 17l-5-5">
</path>
</svg>Found on Google and Maps in your town</li>
<li>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check" aria-hidden="true">
<path d="M20 6 9 17l-5-5">
</path>
</svg>Fast and easy to use on any phone</li>
<li>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check" aria-hidden="true">
<path d="M20 6 9 17l-5-5">
</path>
</svg>One tap to call, book, or ask for a quote</li>
<li>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check" aria-hidden="true">
<path d="M20 6 9 17l-5-5">
</path>
</svg>Looks as trustworthy as the work you do</li>
</ul>
</div>
<div data-reveal="scale" class="" style="--d: 120ms;">
<figure class="ms-ba" ref="comparison" :style="{ '--pos': comparison + '%' }">
<div class="ms-ba__pane" aria-hidden="true">
<div class="ms-old">
<div class="ms-old__bar">YOUR BUSINESS - HOME | ABOUT | CONTACT</div>
<div class="ms-old__h">Welcome to our Website!!</div>
<p class="ms-old__p">We are a local business. Call us for more info. This site is best viewed in Internet Explorer at 800x600. Last updated 2014.</p>
<div class="ms-old__img">[ image coming soon ]</div>
<span class="ms-old__btn">Click Here</span>
<span class="ms-old__counter">Visitors: 000417</span>
</div>
</div>
<div class="ms-ba__pane ms-ba__after" aria-hidden="true">
<div class="ms-new">
<div class="ms-new__nav">
<b>YOUR BUSINESS</b>
<i>Book now</i>
</div>
<div class="ms-new__h">The best in town, <em>now easy to find.</em>
</div>
<p class="ms-new__p">Fast on every phone, found on Google Maps, and one tap from a call.</p>
<span class="ms-new__cta">Get a free quote</span>
<div class="ms-new__row">
<span>
</span>
<span>
</span>
<span>
</span>
</div>
</div>
</div>
<span class="ms-ba__tag" aria-hidden="true" style="left: 1rem; background: rgba(0, 0, 0, 0.65); color: rgb(255, 255, 255);">Before</span>
<span class="ms-ba__tag" aria-hidden="true" style="right: 1rem; background: rgb(61, 74, 47); color: rgb(251, 248, 242);">After</span>
<input class="ms-ba__range" type="range" min="0" max="100" aria-label="Compare an outdated website with a modern one" v-model.number="comparison" data-local-action="" @input="stopComparisonAnimation">
<div class="ms-ba__handle" aria-hidden="true">
<span class="ms-ba__knob">
<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-move-horizontal">
<path d="m18 8 4 4-4 4">
</path>
<path d="M2 12h20">
</path>
<path d="m6 8-4 4 4 4">
</path>
</svg>
</span>
</div>
<figcaption class="sr-only">Illustration comparing an outdated small business website with a modern one.</figcaption>
</figure>
<p class="ms-muted" style="font-size: 0.82rem; margin-top: 0.9rem; text-align: center;">Drag to compare. Illustration, not a client site.</p>
</div>
</div>
</div>
</section>
<section class="ms-section" aria-labelledby="services-title" style="background: var(--ms-cream);">
<div class="ms-wrap">
<div style="display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 1.5rem; margin-bottom: clamp(2.5rem, 5vw, 4rem);">
<div data-reveal="" class="">
<p class="ms-eyebrow">What we do</p>
<h2 id="services-title" class="ms-h2" style="margin-top: 1.25rem; max-width: 40rem;">Everything your business needs to <span class="ms-italic">grow online.</span>
</h2>
</div>
<a data-reveal="fade" class="ms-link" href="#">View all services <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-up-right" aria-hidden="true">
<path d="M7 7h10v10">
</path>
<path d="M7 17 17 7">
</path>
</svg>
</a>
</div>
<div class="ms-services">
<a data-reveal="" class="ms-svc" style="--d: 0ms;" href="#">
<span class="ms-svc__num" aria-hidden="true">01</span>
<div>
<h3 class="ms-svc__title">Custom Website Design</h3>
<p class="ms-svc__why">Beautiful, conversion-focused websites that represent your brand and bring in customers.</p>
</div>
<ul class="ms-svc__list" aria-label="What you get with Custom Website Design">
<li>Hand-coded, not templated</li>
<li>Mobile-first and fast on any phone</li>
<li>Built for local search from day one</li>
</ul>
<span class="ms-svc__arrow" aria-hidden="true">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-up-right">
<path d="M7 7h10v10">
</path>
<path d="M7 17 17 7">
</path>
</svg>
</span>
</a>
<a data-reveal="" class="ms-svc" style="--d: 80ms;" href="#">
<span class="ms-svc__num" aria-hidden="true">02</span>
<div>
<h3 class="ms-svc__title">Website Management</h3>
<p class="ms-svc__why">Keep your site secure, updated, and performing at its best, without lifting a finger.</p>
</div>
<ul class="ms-svc__list" aria-label="What you get with Website Management">
<li>Hosting, security and backups</li>
<li>Content edits when you need them</li>
<li>Flat monthly pricing, no surprises</li>
</ul>
<span class="ms-svc__arrow" aria-hidden="true">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-up-right">
<path d="M7 7h10v10">
</path>
<path d="M7 17 17 7">
</path>
</svg>
</span>
</a>
<a data-reveal="" class="ms-svc" style="--d: 160ms;" href="#">
<span class="ms-svc__num" aria-hidden="true">03</span>
<div>
<h3 class="ms-svc__title">SEO &amp; Local Marketing</h3>
<p class="ms-svc__why">Get found by the people in your area who are already searching for what you do.</p>
</div>
<ul class="ms-svc__list" aria-label="What you get with SEO &amp; Local Marketing">
<li>Google Business Profile optimization</li>
<li>Schema markup and on-page local SEO</li>
<li>Keyword strategy for your city and county</li>
</ul>
<span class="ms-svc__arrow" aria-hidden="true">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-up-right">
<path d="M7 7h10v10">
</path>
<path d="M7 17 17 7">
</path>
</svg>
</span>
</a>
<a data-reveal="" class="ms-svc" style="--d: 240ms;" href="#">
<span class="ms-svc__num" aria-hidden="true">04</span>
<div>
<h3 class="ms-svc__title">Brand Strategy &amp; Consulting</h3>
<p class="ms-svc__why">Build a cohesive brand identity that resonates with the customers you want.</p>
</div>
<ul class="ms-svc__list" aria-label="What you get with Brand Strategy &amp; Consulting">
<li>Brand positioning</li>
<li>Target audience profiles</li>
<li>Visual identity guidance</li>
</ul>
<span class="ms-svc__arrow" aria-hidden="true">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-up-right">
<path d="M7 7h10v10">
</path>
<path d="M7 17 17 7">
</path>
</svg>
</span>
</a>
</div>
</div>
</section>
<section id="work" class="ms-section" aria-labelledby="work-title" style="background: var(--ms-paper); scroll-margin-top: 40px;" @pointermove="moveCursor" @pointerover="showCursor" @pointerleave="hideCursor">
<span class="ms-cursor" aria-hidden="true" ref="cursor">Visit</span>
<div class="ms-wrap">
<div data-reveal="" class="" style="text-align: center; margin-bottom: clamp(3.5rem, 7vw, 6rem);">
<p class="ms-eyebrow ms-eyebrow--center">Selected work</p>
<h2 id="work-title" class="ms-h2" style="margin-top: 1.25rem;">Real businesses. <span class="ms-italic">Real websites.</span>
</h2>
<p class="ms-lead" style="margin: 1.25rem auto 0px;">Every project below is live today. Start with our newest, then tap any site to visit the real thing.</p>
</div>
<article class="ms-spot ms-grain" aria-labelledby="spot-scoops">
<span class="ms-spot__glow" aria-hidden="true">
</span>
<div data-reveal="" class="ms-spot__copy">
<p class="ms-spot__kicker">Featured project<span class="ms-spot__new">New</span>
</p>
<h3 id="spot-scoops" class="ms-spot__title">Wilmore <em>Scoops &amp; Slices</em>
</h3>
<p class="ms-spot__tag">A historic Wilmore soda fountain, brought to life online.</p>
<div class="ms-case__meta">
<span class="ms-chip ms-chip--dark">Custom website</span>
<span class="ms-chip ms-chip--dark">Wilmore, KY</span>
</div>
<p class="ms-spot__text">A brand-new ice cream and pizza shop opened at the old soda fountain inside the historic Sims’ Drug Store on Main Street. We built a custom website around the building itself: its retro counter, its real photos and its story, with the full menu, hours and one-tap calling built right in.</p>
<div class="ms-spot__actions">
<a class="ms-btn ms-btn--gold" href="#">View the case study<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right" aria-hidden="true">
<path d="M5 12h14">
</path>
<path d="m12 5 7 7-7 7">
</path>
</svg>
</a>
<a rel="noopener noreferrer" class="ms-link ms-link--light" href="#">Visit the live site <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-up-right" aria-hidden="true">
<path d="M7 7h10v10">
</path>
<path d="M7 17 17 7">
</path>
</svg>
<span class="sr-only">(opens in a new tab)</span>
</a>
</div>
</div>
<a data-reveal="frame" data-cursor="View case" aria-label="Read the Wilmore Scoops &amp; Slices case study" class="ms-spot__stage" href="#">
<div class="ms-case__frame">
<div class="ms-browser__bar" aria-hidden="true">
<span class="ms-browser__dots">
<i>
</i>
<i>
</i>
<i>
</i>
</span>
<span class="ms-browser__url">wilmorescoopsandslices.com</span>
</div>
<div class="ms-case__img">
<img alt="Wilmore Scoops &amp; Slices website, designed and built by MaddoxSites" width="1200" height="750" loading="lazy" decoding="async" src="maddox/work/scoops-d.svg">
</div>
</div>
<div class="ms-case__phone ms-spot__phone" aria-hidden="true" data-parallax="26">
<img alt="" width="300" height="650" loading="lazy" decoding="async" src="maddox/work/scoops-m.svg">
</div>
</a>
</article>
<div class="ms-work" style="margin-top: clamp(5rem, 10vw, 8rem);">
<article class="ms-case">
<a rel="noopener noreferrer" data-cursor="Visit site" data-reveal="scale" aria-label="Visit the live McCoy-Tirey Masonry website (opens in a new tab)" class="ms-case__media" href="#">
<div class="ms-case__frame">
<div class="ms-browser__bar" aria-hidden="true">
<span class="ms-browser__dots">
<i>
</i>
<i>
</i>
<i>
</i>
</span>
<span class="ms-browser__url">mccoytirey.com</span>
</div>
<div class="ms-case__img">
<img alt="McCoy-Tirey Masonry homepage" width="1200" height="750" loading="lazy" decoding="async" src="maddox/work/mccoy-d.svg">
</div>
</div>
<div class="ms-case__phone" aria-hidden="true" data-parallax="22">
<img alt="" width="300" height="650" loading="lazy" decoding="async" src="maddox/work/mccoy-m.svg">
</div>
</a>
<div data-reveal="" class="" style="--d: 120ms;">
<div class="ms-case__meta">
<span class="ms-chip">Masonry contractor</span>
<span class="ms-chip ms-chip--gold">Nicholasville, KY</span>
</div>
<h3 class="ms-case__title">McCoy-Tirey Masonry</h3>
<p class="ms-case__text">A family-owned masonry contractor needed a website that built trust and showcased their craftsmanship. We delivered a modern site with a CRM-connected quote form and a gallery that turns visitors into qualified leads.</p>
<ul class="ms-case__built">
<li>Quote form wired straight into their CRM</li>
<li>Project gallery that shows the craftsmanship</li>
<li>Local SEO for Nicholasville and Jessamine County</li>
</ul>
<a rel="noopener noreferrer" class="ms-link" style="margin-top: 1.75rem;" href="#">Visit mccoytirey.com <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-up-right" aria-hidden="true">
<path d="M7 7h10v10">
</path>
<path d="M7 17 17 7">
</path>
</svg>
<span class="sr-only">(opens in a new tab)</span>
</a>
</div>
</article>
<article class="ms-case">
<a rel="noopener noreferrer" data-cursor="Visit site" data-reveal="scale" aria-label="Visit the live Blue Collar Concrete Coatings website (opens in a new tab)" class="ms-case__media" href="#">
<div class="ms-case__frame">
<div class="ms-browser__bar" aria-hidden="true">
<span class="ms-browser__dots">
<i>
</i>
<i>
</i>
<i>
</i>
</span>
<span class="ms-browser__url">bluecollarconcretecoatins.com</span>
</div>
<div class="ms-case__img">
<img alt="Blue Collar Concrete Coatings homepage" width="1200" height="750" loading="lazy" decoding="async" src="maddox/work/bluecollar-d.svg">
</div>
</div>
<div class="ms-case__phone" aria-hidden="true" data-parallax="22">
<img alt="" width="300" height="650" loading="lazy" decoding="async" src="maddox/work/bluecollar-m.svg">
</div>
</a>
<div data-reveal="" class="" style="--d: 120ms;">
<div class="ms-case__meta">
<span class="ms-chip">Epoxy and concrete coatings</span>
<span class="ms-chip ms-chip--gold">Winchester, KY</span>
</div>
<h3 class="ms-case__title">Blue Collar Concrete Coatings</h3>
<p class="ms-case__text">Epoxy and concrete coating specialists needed a website that proved their expertise. We built a conversion-focused site with strong visuals, certifications front and center, and an instant inspection request.</p>
<ul class="ms-case__built">
<li>Certifications and trust signals above the fold</li>
<li>One-tap free inspection request</li>
<li>Service pages for every coating type</li>
</ul>
<a rel="noopener noreferrer" class="ms-link" style="margin-top: 1.75rem;" href="#">Visit bluecollarconcretecoatins.com <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-up-right" aria-hidden="true">
<path d="M7 7h10v10">
</path>
<path d="M7 17 17 7">
</path>
</svg>
<span class="sr-only">(opens in a new tab)</span>
</a>
</div>
</article>
<article class="ms-case">
<a rel="noopener noreferrer" data-cursor="Visit site" data-reveal="scale" aria-label="Visit the live Conrad's Outdoor Solutions website (opens in a new tab)" class="ms-case__media" href="#">
<div class="ms-case__frame">
<div class="ms-browser__bar" aria-hidden="true">
<span class="ms-browser__dots">
<i>
</i>
<i>
</i>
<i>
</i>
</span>
<span class="ms-browser__url">conradsllc.com</span>
</div>
<div class="ms-case__img">
<img alt="Conrad's Outdoor Solutions homepage" width="1200" height="750" loading="lazy" decoding="async" src="maddox/work/conrads-d.svg">
</div>
</div>
<div class="ms-case__phone" aria-hidden="true" data-parallax="22">
<img alt="" width="300" height="650" loading="lazy" decoding="async" src="maddox/work/conrads-m.svg">
</div>
</a>
<div data-reveal="" class="" style="--d: 120ms;">
<div class="ms-case__meta">
<span class="ms-chip">Hardscaping and outdoor living</span>
<span class="ms-chip ms-chip--gold">Imperial, PA</span>
</div>
<h3 class="ms-case__title">Conrad's Outdoor Solutions</h3>
<p class="ms-case__text">Hardscaping and outdoor living experts needed a website that justified their premium price point. We delivered a portfolio-driven site that highlights their freeze-thaw expertise and a 3D design consultation funnel.</p>
<ul class="ms-case__built">
<li>3D design consultation booking flow</li>
<li>Detailed service pages and case studies</li>
<li>Image-rich portfolio of finished projects</li>
</ul>
<a rel="noopener noreferrer" class="ms-link" style="margin-top: 1.75rem;" href="#">Visit conradsllc.com <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-up-right" aria-hidden="true">
<path d="M7 7h10v10">
</path>
<path d="M7 17 17 7">
</path>
</svg>
<span class="sr-only">(opens in a new tab)</span>
</a>
</div>
</article>
</div>
<div class="ms-mini-grid" style="margin-top: clamp(4rem, 8vw, 7rem);">
<a rel="noopener noreferrer" data-cursor="Visit site" data-reveal="" class="ms-mini ms-case__media" style="--d: 0ms;" href="#">
<div class="ms-case__frame">
<div class="ms-browser__bar" aria-hidden="true">
<span class="ms-browser__dots">
<i>
</i>
<i>
</i>
<i>
</i>
</span>
<span class="ms-browser__url">garciaandsonconstruction.com</span>
</div>
<div class="ms-case__img">
<img alt="Garcia &amp; Son Construction homepage" width="1200" height="750" loading="lazy" decoding="async" src="maddox/work/garcia-d.svg">
</div>
</div>
<div class="ms-mini__body">
<div>
<b>Garcia &amp; Son Construction</b>
<span>Construction · Nicholasville, KY</span>
</div>
<span class="ms-svc__arrow" aria-hidden="true">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-up-right">
<path d="M7 7h10v10">
</path>
<path d="M7 17 17 7">
</path>
</svg>
</span>
</div>
<span class="sr-only">(opens in a new tab)</span>
</a>
<a rel="noopener noreferrer" data-cursor="Visit site" data-reveal="" class="ms-mini ms-case__media" style="--d: 100ms;" href="#">
<div class="ms-case__frame">
<div class="ms-browser__bar" aria-hidden="true">
<span class="ms-browser__dots">
<i>
</i>
<i>
</i>
<i>
</i>
</span>
<span class="ms-browser__url">heybroclub.com</span>
</div>
<div class="ms-case__img">
<img alt="Hey Bro Club homepage" width="1200" height="750" loading="lazy" decoding="async" src="maddox/work/heybro-d.svg">
</div>
</div>
<div class="ms-mini__body">
<div>
<b>Hey Bro Club</b>
<span>Brotherhood ministry · Faith-driven ministry</span>
</div>
<span class="ms-svc__arrow" aria-hidden="true">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-up-right">
<path d="M7 7h10v10">
</path>
<path d="M7 17 17 7">
</path>
</svg>
</span>
</div>
<span class="sr-only">(opens in a new tab)</span>
</a>
</div>
<div data-reveal="fade" class="" style="text-align: center; margin-top: clamp(3rem, 6vw, 4.5rem);">
<a class="ms-btn ms-btn--ghost" href="#">See the full portfolio<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right" aria-hidden="true">
<path d="M5 12h14">
</path>
<path d="m12 5 7 7-7 7">
</path>
</svg>
</a>
</div>
</div>
</section>
<section class="ms-facts" aria-label="At a glance">
<div class="ms-wrap ms-facts__grid">
<div data-reveal="fade" class="ms-fact" style="--d: 0ms;">
<b>$899</b>
<span>Flat-rate sites from</span>
</div>
<div data-reveal="fade" class="ms-fact" style="--d: 90ms;">
<b>2–4 weeks</b>
<span>Typical launch time</span>
</div>
<div data-reveal="fade" class="ms-fact" style="--d: 180ms;">
<b>5 stars</b>
<span>Rated on Google</span>
</div>
<div data-reveal="fade" class="ms-fact" style="--d: 270ms;">
<b>Wilmore, KY</b>
<span>Home base</span>
</div>
</div>
</section>
<section class="ms-section ms-dark" aria-labelledby="process-title">
<div class="ms-wrap">
<div data-reveal="" class="" style="display: grid; gap: 1.5rem; max-width: 44rem;">
<p class="ms-eyebrow">How it works</p>
<h2 id="process-title" class="ms-h2">A clear process, <span style="font-style: italic; font-weight: 400; color: var(--ms-gold);">start to finish.</span>
</h2>
<p class="ms-lead">You always know what is happening, what it costs, and when it will be done.</p>
</div>
<div class="ms-steps" ref="steps">
<div class="ms-steps__rail" aria-hidden="true">
<i style="--p: 0;" :style="{ '--p': processProgress }">
</i>
</div>
<ol>
<li class="ms-step" :class="{ 'is-on': processProgress >= 0.06 || processProgress >= .999 }">
<span class="ms-step__dot" aria-hidden="true">1</span>
<h3 class="ms-step__title">Discover</h3>
<p class="ms-step__text">We learn about your business, your goals, and your customers, then map out a clear plan and timeline before any work begins.</p>
</li>
<li class="ms-step" :class="{ 'is-on': processProgress >= 0.26 || processProgress >= .999 }">
<span class="ms-step__dot" aria-hidden="true">2</span>
<h3 class="ms-step__title">Design</h3>
<p class="ms-step__text">We craft a custom design around your brand and the way your customers actually look for you.</p>
</li>
<li class="ms-step" :class="{ 'is-on': processProgress >= 0.45999999999999996 || processProgress >= .999 }">
<span class="ms-step__dot" aria-hidden="true">3</span>
<h3 class="ms-step__title">Build</h3>
<p class="ms-step__text">We hand-code your site for speed, mobile, and local SEO, using modern, secure technology.</p>
</li>
<li class="ms-step" :class="{ 'is-on': processProgress >= 0.6599999999999999 || processProgress >= .999 }">
<span class="ms-step__dot" aria-hidden="true">4</span>
<h3 class="ms-step__title">Refine</h3>
<p class="ms-step__text">You review everything and we adjust until it fits your vision. Most small business sites launch in 2 to 4 weeks.</p>
</li>
<li class="ms-step" :class="{ 'is-on': processProgress >= 0.86 || processProgress >= .999 }">
<span class="ms-step__dot" aria-hidden="true">5</span>
<h3 class="ms-step__title">Launch &amp; grow</h3>
<p class="ms-step__text">We take the site live and keep supporting it, with optional monthly management and local marketing when you want help growing.</p>
</li>
</ol>
</div>
<div data-reveal="fade" class="" style="margin-top: 3rem;">
<a class="ms-btn ms-btn--gold" href="#">Start with a free audit<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right" aria-hidden="true">
<path d="M5 12h14">
</path>
<path d="m12 5 7 7-7 7">
</path>
</svg>
</a>
</div>
</div>
</section>
<section class="ms-section" aria-labelledby="reviews-title" style="background: var(--ms-cream);">
<div class="ms-wrap ms-split" style="display: grid; gap: clamp(2.5rem, 6vw, 5rem);">
<div data-reveal="" class="">
<p class="ms-eyebrow">Kind words</p>
<h2 id="reviews-title" class="ms-h2" style="margin-top: 1.25rem;">5-star rated <span class="ms-italic">on Google.</span>
</h2>
<p class="ms-lead" style="margin-top: 1.25rem;">Rated by Kentucky small business owners we have built for.</p>
<a class="ms-link" style="margin-top: 1.75rem;" href="#">Read all reviews <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-up-right" aria-hidden="true">
<path d="M7 7h10v10">
</path>
<path d="M7 17 17 7">
</path>
</svg>
</a>
</div>
<div data-reveal="" class="" style="--d: 120ms;">
<div class="ms-quote">
<span class="ms-quote__mark" aria-hidden="true">“</span>
<blockquote class="ms-quote__text is-swap" id="ms-review-panel" role="tabpanel" aria-live="polite" :key="review">{{ currentReview.text }}</blockquote>
<div class="ms-quote__who">
<span class="ms-quote__avatar" aria-hidden="true">{{ reviewInitials }}</span>
<div>
<div style="font-weight: 700; color: var(--ms-ink);">{{ currentReview.name }}</div>
<div class="ms-muted" style="font-size: 0.9rem;">
<span class="ms-stars" aria-label="5 out of 5 stars">★★★★★</span> &nbsp;Google review</div>
</div>
</div>
<div class="ms-quote__tabs" role="tablist" aria-label="Client reviews" @keydown="reviewKeys">
<button type="button" role="tab" class="ms-quote__tab" aria-controls="ms-review-panel" :aria-selected="String(review === 0)" :tabindex="review === 0 ? 0 : -1" data-local-action="" @click="review = 0">Jacob Tipton</button>
<button type="button" role="tab" class="ms-quote__tab" aria-controls="ms-review-panel" :aria-selected="String(review === 1)" :tabindex="review === 1 ? 0 : -1" data-local-action="" @click="review = 1">Braxton Pittman</button>
<button type="button" role="tab" class="ms-quote__tab" aria-controls="ms-review-panel" :aria-selected="String(review === 2)" :tabindex="review === 2 ? 0 : -1" data-local-action="" @click="review = 2">Kiley Hughbanks</button>
</div>
</div>
</div>
</div>
</section>
<section class="ms-section" aria-labelledby="mission-title" style="background: var(--ms-paper);">
<div class="ms-wrap">
<div data-reveal="scale" class="ms-mission">
<p class="ms-eyebrow">Why MaddoxSites</p>
<h2 id="mission-title" class="ms-h2" style="margin-top: 1.25rem; max-width: 46rem;">We lift up businesses <span style="font-style: italic; font-weight: 400; color: var(--ms-gold);">to lift up people.</span>
</h2>
<p style="margin-top: 1.5rem; max-width: 40rem; line-height: 1.8; color: rgb(226, 220, 205); font-size: 1.1rem;">MaddoxSitesCo is a Christian-owned agency in Wilmore, Kentucky. We believe in stewarding your business well, and we help businesses grow through honest work, strategic thinking, and exceptional service. No outsourced template farms, no ticket queues, no surprise upsells.</p>
<blockquote class="ms-mission__verse">“Whatever you do, work at it with all your heart, as working for the Lord.”<cite>Colossians 3:23</cite>
</blockquote>
<div class="ms-values">
<div class="ms-value">
<h3>Hand-coded, not templated</h3>
<p>Every site is hand-coded for speed and structured for local SEO. Slow template-builder sites lose ground on phones, and Google uses page speed as a ranking signal.</p>
</div>
<div class="ms-value">
<h3>Local SEO that wins the 3-pack</h3>
<p>Every build includes Google Business Profile optimization, schema markup, citation work, and on-page SEO targeting your city and county.</p>
</div>
<div class="ms-value">
<h3>Flat-rate, no surprises</h3>
<p>Websites start at $899 with transparent flat-rate packages and optional monthly management. You always know what you are paying for.</p>
</div>
<div class="ms-value">
<h3>Built by Kentuckians</h3>
<p>We live here and shop at the businesses we build for. That local knowledge shows up in your content, and Google rewards it.</p>
</div>
<div class="ms-value">
<h3>Faith-driven, integrity-first</h3>
<p>We do what we say, we honor our quotes, and we never run high-pressure sales. Your business and your trust are gifts we take seriously.</p>
</div>
<div class="ms-value">
<h3>Mobile-first, always</h3>
<p>Most local searches happen on phones, so we design for the phone first: tap targets sized right, readable type, and forms that work with one thumb.</p>
</div>
</div>
<div style="margin-top: 2.5rem;">
<a class="ms-btn ms-btn--light" href="#">Learn more about us<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right" aria-hidden="true">
<path d="M5 12h14">
</path>
<path d="m12 5 7 7-7 7">
</path>
</svg>
</a>
</div>
</div>
</div>
</section>
<section id="locations" class="ms-section--tight" aria-labelledby="cities-title" style="background: var(--ms-paper); padding-top: 0px;">
<div class="ms-wrap">
<div class="ms-split" style="display: grid; gap: 2rem; align-items: start;">
<div data-reveal="" class="">
<p class="ms-eyebrow">Where we work</p>
<h2 id="cities-title" class="ms-h2" style="margin-top: 1.25rem; font-size: clamp(1.9rem, 3.6vw, 2.75rem);">Kentucky cities we serve</h2>
<p class="ms-body" style="margin-top: 1rem; max-width: 30rem;">Based in Wilmore, in the heart of the Bluegrass, we build websites and run local SEO for small businesses across Central Kentucky and beyond. Pick your city to see how we help local businesses rank in Google search and Maps.</p>
</div>
<div data-reveal="" class="" style="--d: 100ms;">
<nav class="ms-cities" aria-label="Kentucky service areas">
<a class="ms-city" href="#">Lexington <small>Fayette Co.</small>
</a>
<a class="ms-city" href="#">Nicholasville <small>Jessamine Co.</small>
</a>
<a class="ms-city" href="#">Wilmore <small>Our hometown</small>
</a>
<a class="ms-city" href="#">Richmond <small>Madison Co.</small>
</a>
<a class="ms-city" href="#">Winchester <small>Clark Co.</small>
</a>
<a class="ms-city" href="#">Harrodsburg <small>Mercer Co.</small>
</a>
<a class="ms-city" href="#">Mt. Sterling <small>Montgomery Co.</small>
</a>
<a class="ms-city" href="#">Versailles <small>Woodford Co.</small>
</a>
<a class="ms-city" href="#">Georgetown <small>Scott Co.</small>
</a>
<a class="ms-city" href="#">Danville <small>Boyle Co.</small>
</a>
<a class="ms-city" href="#">Frankfort <small>Franklin Co.</small>
</a>
<a class="ms-city" href="#">Berea <small>Madison Co.</small>
</a>
</nav>
<p class="ms-muted" style="margin-top: 1.25rem; font-size: 0.92rem;">Don't see your city? We serve all 422 cities and towns across Kentucky, from Louisville and Bowling Green to the Appalachian foothills. <a class="ms-link" style="font-size: inherit;" href="#">Tell us where you are</a>
</p>
</div>
</div>
</div>
</section>
<section class="ms-section" aria-labelledby="rank-title" style="background: var(--ms-cream);">
<div class="ms-wrap">
<div class="ms-split" style="display: grid; gap: clamp(2rem, 5vw, 4rem); align-items: start;">
<div data-reveal="" class="" style="position: sticky; top: 110px;">
<p class="ms-eyebrow">Local SEO in 2026</p>
<h2 id="rank-title" class="ms-h2" style="margin-top: 1.25rem; font-size: clamp(1.9rem, 3.6vw, 2.9rem);">What it actually takes to rank in Kentucky in 2026</h2>
<p class="ms-pull" style="margin-top: 2rem;">The websites that ranked in 2022 are getting buried in 2026, because the bar has moved.</p>
</div>
<div data-reveal="" class="ms-article" style="--d: 100ms;">
<p>The local SEO landscape has changed enormously in the last two years. Google now uses mobile page speed, Core Web Vitals, structured data, and hyperlocal content depth as primary ranking factors for the "near me" and "[service] [city] KY" searches that bring you customers. The websites that ranked in 2022 are getting buried in 2026, not because they did anything wrong, but because the bar has moved.</p>
<p>Here is what actually moves the needle for a Kentucky small business website right now. First, page speed. Your site needs to load in under two seconds on a mid-range Android phone over a 4G connection. If it doesn't, Google ranks faster competitors above you regardless of your reviews or content. Second, structured data. Your site needs LocalBusiness schema, FAQ schema, and review schema properly implemented in JSON-LD. This is what makes your business show up with rich result enhancements in Google search. Third, on-page local relevance. Your pages need to reference your specific city, county, neighborhoods, and landmarks in natural English: not stuffed, but meaningfully integrated. Fourth, Google Business Profile alignment. Your GBP listing, your website's NAP (name, address, phone), and your citations across the web all need to match exactly. Any inconsistency causes Google to lose confidence in your business.</p>
<p>Every website we build for a Kentucky business hits all four of those marks by default. That is not an upsell; that is the baseline. Then we layer in industry-specific conversion optimization, mobile-first UX, ongoing performance monitoring, and a content strategy that keeps your local relevance fresh. That is how a Kentucky small business actually competes in 2026.</p>
<p>If you have been wondering why your current website isn't bringing in leads, even though your service is great and your reviews are strong, this is almost certainly the answer. The good news is that fixing it is not as expensive or as hard as you've been told. Let's talk.</p>
</div>
</div>
</div>
</section>
<section class="ms-section" aria-labelledby="faq-title" style="background: var(--ms-paper);">
<div class="ms-wrap ms-wrap--narrow">
<div data-reveal="" class="" style="text-align: center; margin-bottom: 3rem;">
<p class="ms-eyebrow ms-eyebrow--center">Questions</p>
<h2 id="faq-title" class="ms-h2" style="margin-top: 1.25rem;">Frequently asked questions</h2>
</div>
<div data-reveal="" class="ms-faq">
<details open="">
<summary>
<h3 style="font: inherit; color: inherit;">How much does a website cost in Kentucky?</h3>
<span class="ms-faq__icon" aria-hidden="true">
</span>
</summary>
<p class="ms-faq__a">MaddoxSites offers flat-rate small business websites starting at $899. Most Kentucky small business websites fall between $899 and $1,200 depending on pages and features, with optional monthly partnership plans for businesses that want us handling their marketing too.</p>
</details>
<details>
<summary>
<h3 style="font: inherit; color: inherit;">What areas do you serve?</h3>
<span class="ms-faq__icon" aria-hidden="true">
</span>
</summary>
<p class="ms-faq__a">MaddoxSites is based in Wilmore, Kentucky and proudly serves Nicholasville, Lexington, Richmond, Harrodsburg, Winchester, Mount Sterling, and the entire Central Kentucky / Bluegrass region. We work remotely with clients statewide and nationwide.</p>
</details>
<details>
<summary>
<h3 style="font: inherit; color: inherit;">How long does it take to build a website?</h3>
<span class="ms-faq__icon" aria-hidden="true">
</span>
</summary>
<p class="ms-faq__a">Most small business websites launch in 2 to 4 weeks. Larger sites with e-commerce, custom integrations, or many pages may take 6 to 8 weeks. We provide a clear timeline before any work begins.</p>
</details>
<details>
<summary>
<h3 style="font: inherit; color: inherit;">Do you offer local SEO?</h3>
<span class="ms-faq__icon" aria-hidden="true">
</span>
</summary>
<p class="ms-faq__a">Yes. Every MaddoxSites build includes on-page SEO, Google Business Profile optimization, schema markup, and local keyword targeting so customers find you in Google Search and Google Maps.</p>
</details>
<details>
<summary>
<h3 style="font: inherit; color: inherit;">Do you offer ongoing website management?</h3>
<span class="ms-faq__icon" aria-hidden="true">
</span>
</summary>
<p class="ms-faq__a">Yes. We offer monthly website management plans that include hosting, updates, security, backups, and content edits. Flat monthly pricing with no surprises.</p>
</details>
<details>
<summary>
<h3 style="font: inherit; color: inherit;">Will my website work on mobile phones?</h3>
<span class="ms-faq__icon" aria-hidden="true">
</span>
</summary>
<p class="ms-faq__a">Every website we build is fully responsive and tested on iPhone, Android, tablet, and desktop. Mobile-first design is standard, not an upgrade.</p>
</details>
</div>
</div>
</section>
<section id="start" class="ms-section ms-cta" aria-labelledby="cta-title">
<div class="ms-wrap ms-cta__grid">
<div data-reveal="" class="">
<p class="ms-eyebrow">Start a project</p>
<h2 id="cta-title" class="ms-h2" style="margin-top: 1.25rem;">Let's build a website your business can be <span style="font-style: italic; font-weight: 400; color: var(--ms-gold);">proud of.</span>
</h2>
<p class="ms-lead" style="margin-top: 1.5rem; color: rgb(207, 198, 181);">Tell us a little about your business and we will reply within 24 hours with honest advice and a clear next step.</p>
<div class="ms-cta__ways">
<a class="ms-cta__way" href="#" v-if="contact.phone">
<span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-phone" aria-hidden="true">
<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z">
</path>
</svg>
</span>
<div>
<small>Call or text</small>{{ contact.phone }}</div>
</a>
<a class="ms-cta__way" href="#" v-if="contact.email">
<span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail" aria-hidden="true">
<rect width="20" height="16" x="2" y="4" rx="2">
</rect>
<path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7">
</path>
</svg>
</span>
<div style="min-width: 0px; overflow-wrap: anywhere;">
<small>Email</small>{{ contact.email }}</div>
</a>
<a class="ms-cta__way" href="#">
<span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-calendar-check" aria-hidden="true">
<path d="M8 2v4">
</path>
<path d="M16 2v4">
</path>
<rect width="18" height="18" x="3" y="4" rx="2">
</rect>
<path d="M3 10h18">
</path>
<path d="m9 16 2 2 4-4">
</path>
</svg>
</span>
<div>
<small>Prefer more detail?</small>Get your free website audit</div>
</a>
</div>
</div>
<div data-reveal="" class="" style="--d: 120ms;">
<form class="ms-form" aria-describedby="ms-form-note" @submit.prevent="submitProject">
<div class="ms-hp" aria-hidden="true">
<label for="hp_company_site">Leave this field empty</label>
<input id="hp_company_site" name="company_website" type="text" tabindex="-1" autocomplete="off">
</div>
<div class="ms-form__grid">
<div class="ms-field">
<input id="qf_name" name="name" type="text" autocomplete="name" required="" placeholder=" ">
<label for="qf_name">Your name *</label>
</div>
<div class="ms-field">
<input id="qf_business" name="business" type="text" autocomplete="organization" required="" placeholder=" ">
<label for="qf_business">Business name *</label>
</div>
<div class="ms-field">
<input id="qf_email" name="email" type="email" autocomplete="email" required="" placeholder=" ">
<label for="qf_email">Email *</label>
</div>
<div class="ms-field">
<input id="qf_phone" name="phone" type="tel" autocomplete="tel" required="" placeholder=" ">
<label for="qf_phone">Phone *</label>
</div>
<div class="ms-field">
<select id="qf_current" name="current">
<option value="">Choose one</option>
<option value="no website">I don't have a website</option>
<option value="needs redesign">My website needs a redesign</option>
<option value="needs updates">My website needs updates</option>
</select>
<label for="qf_current">Current website</label>
</div>
<div class="ms-field">
<select id="qf_timeline" name="timeline">
<option value="">Choose one</option>
<option value="ASAP">As soon as possible</option>
<option value="1-3 months">In 1 to 3 months</option>
<option value="3-6 months">In 3 to 6 months</option>
<option value="flexible">I'm flexible</option>
</select>
<label for="qf_timeline">Timeline</label>
</div>
<div class="ms-field ms-form__full">
<textarea id="qf_message" name="message" required="" placeholder=" ">
</textarea>
<label for="qf_message">What do you need help with? *</label>
</div>
</div>
<div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem; margin-top: 1.25rem;">
<p id="ms-form-note" class="ms-form__note">No pressure and no obligation. We reply within 24 hours.</p>
<button type="submit" class="ms-btn" data-redirect="">Send my project<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right" aria-hidden="true">
<path d="M5 12h14">
</path>
<path d="m12 5 7 7-7 7">
</path>
</svg>
</button>
</div>
</form>
</div>
</div>
</section>
</div>
<HomeFooter :contact="contact" />
</div>
</main>
</template>

<script>
import HomeHeader from "@/components/HomeHeader.vue";
import HomeFooter from "@/components/HomeFooter.vue";

const projects = [
  {
    "key": "scoops",
    "name": "Wilmore Scoops & Slices",
    "host": "wilmorescoopsandslices.com",
    "place": "Wilmore, KY"
  },
  {
    "key": "mccoy",
    "name": "McCoy-Tirey Masonry",
    "host": "mccoytirey.com",
    "place": "Nicholasville, KY"
  },
  {
    "key": "bluecollar",
    "name": "Blue Collar Concrete Coatings",
    "host": "bluecollarconcretecoatins.com",
    "place": "Winchester, KY"
  },
  {
    "key": "conrads",
    "name": "Conrad's Outdoor Solutions",
    "host": "conradsllc.com",
    "place": "Imperial, PA"
  },
  {
    "key": "garcia",
    "name": "Garcia & Son Construction",
    "host": "garciaandsonconstruction.com",
    "place": "Nicholasville, KY"
  },
  {
    "key": "heybro",
    "name": "Hey Bro Club",
    "host": "heybroclub.com",
    "place": "Faith-driven ministry"
  }
];
const reviews = [
  {
    "name": "Jacob Tipton",
    "text": "MaddoxSitesCo built us a beautiful website that actually brings in new customers. Best investment we made for our business."
  },
  {
    "name": "Braxton Pittman",
    "text": "Professional, fast, and affordable. They understood exactly what we needed and delivered beyond our expectations."
  },
  {
    "name": "Kiley Hughbanks",
    "text": "The whole team was amazing to work with. Our new website looks incredible and has helped grow our local presence."
  }
];

export default {
  name: "Home",
  components: { HomeHeader, HomeFooter },
  data: () => ({ projects, slide: 0, review: 0, comparison: 56, processProgress: 0 }),
  computed: {
    contact() {
      const contact = (window.APP_CONFIG && window.APP_CONFIG.contact) || {};
      return { ...contact, address: contact.address || (contact.locations || []).join(" · ") };
    },
    currentProject() { return projects[this.slide]; },
    currentReview() { return reviews[this.review]; },
    reviewInitials() { return this.currentReview.name.split(" ").map(part => part[0]).join(""); },
  },
  mounted() {
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    this.observers = [];
    this.scrollFrame = this.pointerFrame = this.comparisonFrame = 0;
    this.showcaseVisible = true;
    this.showcasePaused = false;
    this.comparisonTouched = false;
    this.parallax = Array.from(this.$el.querySelectorAll("[data-parallax]"));
    this.setupReveals();
    const showcaseObserver = new IntersectionObserver(([entry]) => { this.showcaseVisible = entry.isIntersecting; this.restartShowcase(); });
    showcaseObserver.observe(this.$refs.showcase);
    this.observers.push(showcaseObserver);
    if (!this.reducedMotion) {
      const comparisonObserver = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        comparisonObserver.disconnect();
        if (this.comparisonTouched) return;
        const start = performance.now();
        const animate = now => {
          const progress = Math.min(1, (now - start) / 1800);
          this.comparison = 56 + Math.sin(progress * Math.PI * 2) * 16 * (1 - progress);
          if (progress < 1) this.comparisonFrame = requestAnimationFrame(animate);
        };
        this.comparisonFrame = requestAnimationFrame(animate);
      }, { threshold: .5 });
      comparisonObserver.observe(this.$refs.comparison);
      this.observers.push(comparisonObserver);
    }
    this.restartShowcase();
    this.updateScrollEffects();
    window.addEventListener("scroll", this.scheduleScroll, { passive: true });
    window.addEventListener("resize", this.scheduleScroll);
    window.addEventListener("pointermove", this.moveShowcase, { passive: true });
  },
  beforeDestroy() {
    this.observers.forEach(observer => observer.disconnect());
    clearInterval(this.showcaseTimer);
    clearTimeout(this.revealTimer);
    cancelAnimationFrame(this.scrollFrame);
    cancelAnimationFrame(this.pointerFrame);
    cancelAnimationFrame(this.comparisonFrame);
    window.removeEventListener("scroll", this.scheduleScroll);
    window.removeEventListener("resize", this.scheduleScroll);
    window.removeEventListener("pointermove", this.moveShowcase);
  },
  methods: {
    setupReveals() {
      const elements = this.$el.querySelectorAll("[data-reveal]");
      if (this.reducedMotion) { elements.forEach(element => element.classList.add("is-in")); return; }
      this.revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          this.revealObserver.unobserve(entry.target);
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: .1 });
      elements.forEach(element => this.revealObserver.observe(element));
      this.observers.push(this.revealObserver);
    },
    restartShowcase() {
      clearInterval(this.showcaseTimer);
      if (this.reducedMotion || this.showcasePaused || !this.showcaseVisible) return;
      this.showcaseTimer = setInterval(() => { this.slide = (this.slide + 1) % projects.length; }, 5200);
    },
    pauseShowcase() { this.showcasePaused = true; this.restartShowcase(); },
    resumeShowcase(event) {
      if (event.type === "focusout" && this.$refs.showcase.contains(event.relatedTarget)) return;
      this.showcasePaused = false;
      this.restartShowcase();
    },
    stopComparisonAnimation() {
      this.comparisonTouched = true;
      cancelAnimationFrame(this.comparisonFrame);
    },
    scheduleScroll() {
      if (!this.scrollFrame) this.scrollFrame = requestAnimationFrame(this.updateScrollEffects);
      clearTimeout(this.revealTimer);
      this.revealTimer = setTimeout(() => {
        this.$el.querySelectorAll("[data-reveal]:not(.is-in)").forEach(element => {
          if (element.getBoundingClientRect().top < window.innerHeight) {
            element.classList.add("is-in");
            if (this.revealObserver) this.revealObserver.unobserve(element);
          }
        });
      }, 180);
    },
    updateScrollEffects() {
      this.scrollFrame = 0;
      const height = window.innerHeight;
      const rect = this.$refs.steps.getBoundingClientRect();
      this.processProgress = this.reducedMotion ? 1 : Math.max(0, Math.min(1, (height * .7 - rect.top) / (rect.height + height * .35)));
      if (this.reducedMotion || !this.finePointer || window.innerWidth < 900) { this.parallax.forEach(element => element.style.removeProperty("--par")); return; }
      this.parallax.forEach(element => {
        const bounds = element.getBoundingClientRect();
        if (bounds.bottom < -height * .15 || bounds.top > height * 1.15) return;
        const distance = parseFloat(element.dataset.parallax) || 24;
        element.style.setProperty("--par", (((bounds.top + bounds.height / 2) / height - .5) * -distance).toFixed(1) + "px");
      });
    },
    moveShowcase(event) {
      if (this.reducedMotion || !this.finePointer) return;
      this.pointerX = event.clientX; this.pointerY = event.clientY;
      if (this.pointerFrame) return;
      this.pointerFrame = requestAnimationFrame(() => {
        this.pointerFrame = 0;
        this.$refs.showcase.style.setProperty("--px", ((this.pointerX / window.innerWidth - .5) * 10).toFixed(2) + "px");
        this.$refs.showcase.style.setProperty("--py", ((this.pointerY / window.innerHeight - .5) * 8).toFixed(2) + "px");
      });
    },
    moveCursor(event) {
      if (this.reducedMotion || !this.finePointer) return;
      this.$refs.cursor.style.setProperty("--cx", event.clientX + "px");
      this.$refs.cursor.style.setProperty("--cy", event.clientY + "px");
    },
    showCursor(event) {
      if (this.reducedMotion || !this.finePointer) return;
      const link = event.target.closest("[data-cursor]");
      this.$refs.cursor.classList.toggle("is-on", Boolean(link));
      if (link) this.$refs.cursor.textContent = link.dataset.cursor || "Visit";
    },
    hideCursor() { this.$refs.cursor.classList.remove("is-on"); },
    reviewKeys(event) {
      if (!["ArrowRight", "ArrowLeft"].includes(event.key)) return;
      event.preventDefault();
      this.review = (this.review + (event.key === "ArrowRight" ? 1 : -1) + reviews.length) % reviews.length;
      this.$nextTick(() => this.$el.querySelectorAll(".ms-quote__tab")[this.review].focus());
    },
    submitProject() { this.$el.querySelector('button[data-redirect]').click(); },
  },
};
</script>
