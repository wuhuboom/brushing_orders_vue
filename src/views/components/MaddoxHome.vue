<template>
  <div ref="content" class="maddox-home ms-js" lang="en" dir="ltr">
    <div class="ms-page">
      <section class="ms-hero ms-grain" aria-labelledby="hero-title">
        <svg
          class="ms-branch"
          viewBox="0 0 300 220"
          fill="none"
          aria-hidden="true"
          style="
            left: -80px;
            bottom: -40px;
            width: min(30cqw, 320px);
            opacity: 0.35;
          "
        >
          <path
            d="M8 210 C70 170 120 140 180 90 C220 58 250 34 292 10"
            stroke="currentColor"
            stroke-width="1.4"
          ></path>
          <path
            d="M70 172 C60 150 64 128 82 112 C90 134 86 156 70 172 Z"
            stroke="currentColor"
            stroke-width="1.2"
          ></path>
          <path
            d="M120 138 C140 130 162 134 176 150 C154 158 134 154 120 138 Z"
            stroke="currentColor"
            stroke-width="1.2"
          ></path>
          <path
            d="M160 104 C152 82 158 60 178 46 C184 70 178 90 160 104 Z"
            stroke="currentColor"
            stroke-width="1.2"
          ></path>
          <path
            d="M212 70 C232 66 252 72 264 88 C242 94 224 88 212 70 Z"
            stroke="currentColor"
            stroke-width="1.2"
          ></path>
        </svg>
        <div class="ms-wrap ms-hero__grid">
          <div>
            <p class="ms-eyebrow ms-fade-up" style="--d: 80ms">
              Web design · Wilmore, Kentucky
            </p>
            <h1 id="hero-title" class="ms-display" style="margin-top: 24px">
              <span class="ms-line"
                ><span style="--d: 150ms">Websites that</span></span
              ><span class="ms-line"
                ><span style="--d: 260ms"
                  >bring in <em class="ms-gold-italic">business.</em></span
                ></span
              >
            </h1>
            <p class="ms-lead ms-nudge" style="--d: 300ms; margin-top: 28px">
              Steward your business well. Start online. We design and hand-code
              fast, beautiful websites for small businesses across Kentucky,
              with local SEO built into every one.
            </p>
            <div
              class="ms-hero__ctas ms-fade-up"
              style="--d: 650ms; margin-top: 36px"
            >
              <RouterLink class="ms-btn" to="/contact"
                >Get your free website audit<svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-arrow-right"
                  aria-hidden="true"
                >
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path></svg></RouterLink
              ><RouterLink class="ms-btn ms-btn--ghost" to="/contact"
                >See our work</RouterLink
              >
            </div>
            <div
              class="ms-hero__proof ms-fade-up"
              style="--d: 800ms; margin-top: 32px"
            >
              <span
                ><span class="ms-stars" aria-hidden="true">★★★★★</span>{{ " "
                }}<b>5-star rated</b> on Google</span
              ><span><b>From $899</b>, flat-rate</span
              ><span>Most sites live in <b>2 to 4 weeks</b></span>
            </div>
          </div>
          <div
            class="ms-show ms-fade-up"
            style="--d: 500ms; --px: -0.43px; --py: -2.05px"
            ref="showcase"
            @mouseenter="paused = true"
            @mouseleave="paused = false"
            @focusin="paused = true"
            @focusout="paused = false"
          >
            <div
              class="ms-show__ticks"
              role="group"
              aria-label="Choose a client site"
            >
              <button
                @click="activeSite = 0"
                type="button"
                aria-label="Show Wilmore Scoops &amp; Slices"
                :aria-current="String(activeSite === 0)"
              ></button
              ><button
                @click="activeSite = 1"
                type="button"
                aria-label="Show McCoy-Tirey Masonry"
                :aria-current="String(activeSite === 1)"
              ></button
              ><button
                @click="activeSite = 2"
                type="button"
                aria-label="Show Blue Collar Concrete Coatings"
                :aria-current="String(activeSite === 2)"
              ></button
              ><button
                @click="activeSite = 3"
                type="button"
                aria-label="Show Conrad's Outdoor Solutions"
                :aria-current="String(activeSite === 3)"
              ></button
              ><button
                @click="activeSite = 4"
                type="button"
                aria-label="Show Garcia &amp; Son Construction"
                :aria-current="String(activeSite === 4)"
              ></button
              ><button
                @click="activeSite = 5"
                type="button"
                aria-label="Show Hey Bro Club"
                :aria-current="String(activeSite === 5)"
              ></button>
            </div>
            <div class="ms-browser">
              <div class="ms-browser__bar" aria-hidden="true">
                <span class="ms-browser__dots"><i></i><i></i><i></i></span
                ><span class="ms-browser__url">{{ currentSite.host }}</span>
              </div>
              <div class="ms-browser__screen">
                <img
                  class="ms-shot"
                  src="/maddox-home/scoops-d.svg"
                  width="1200"
                  height="750"
                  fetchpriority="high"
                  decoding="async"
                  :class="{ 'is-active': activeSite === 0 }"
                  :aria-hidden="activeSite !== 0"
                  :alt="
                    activeSite === 0
                      ? sites[0].name +
                        ' website, designed and built by MaddoxSites'
                      : ''
                  "
                /><img
                  class="ms-shot"
                  src="/maddox-home/mccoy-d.svg"
                  width="1200"
                  height="750"
                  decoding="async"
                  :class="{ 'is-active': activeSite === 1 }"
                  :aria-hidden="activeSite !== 1"
                  :alt="
                    activeSite === 1
                      ? sites[1].name +
                        ' website, designed and built by MaddoxSites'
                      : ''
                  "
                /><img
                  class="ms-shot"
                  src="/maddox-home/bluecollar-d.svg"
                  width="1200"
                  height="750"
                  decoding="async"
                  :class="{ 'is-active': activeSite === 2 }"
                  :aria-hidden="activeSite !== 2"
                  :alt="
                    activeSite === 2
                      ? sites[2].name +
                        ' website, designed and built by MaddoxSites'
                      : ''
                  "
                /><img
                  class="ms-shot"
                  src="/maddox-home/conrads-d.svg"
                  width="1200"
                  height="750"
                  decoding="async"
                  :class="{ 'is-active': activeSite === 3 }"
                  :aria-hidden="activeSite !== 3"
                  :alt="
                    activeSite === 3
                      ? sites[3].name +
                        ' website, designed and built by MaddoxSites'
                      : ''
                  "
                /><img
                  class="ms-shot"
                  src="/maddox-home/garcia-d.svg"
                  width="1200"
                  height="750"
                  decoding="async"
                  :class="{ 'is-active': activeSite === 4 }"
                  :aria-hidden="activeSite !== 4"
                  :alt="
                    activeSite === 4
                      ? sites[4].name +
                        ' website, designed and built by MaddoxSites'
                      : ''
                  "
                /><img
                  class="ms-shot"
                  src="/maddox-home/heybro-d.svg"
                  width="1200"
                  height="750"
                  decoding="async"
                  :class="{ 'is-active': activeSite === 5 }"
                  :aria-hidden="activeSite !== 5"
                  :alt="
                    activeSite === 5
                      ? sites[5].name +
                        ' website, designed and built by MaddoxSites'
                      : ''
                  "
                />
              </div>
            </div>
            <div class="ms-phone" aria-hidden="true">
              <div class="ms-phone__screen">
                <img
                  class="ms-shot"
                  src="/maddox-home/scoops-m.svg"
                  width="300"
                  height="650"
                  decoding="async"
                  :class="{ 'is-active': activeSite === 0 }"
                  :aria-hidden="activeSite !== 0"
                  :alt="
                    activeSite === 0
                      ? sites[0].name +
                        ' website, designed and built by MaddoxSites'
                      : ''
                  "
                /><img
                  class="ms-shot"
                  src="/maddox-home/mccoy-m.svg"
                  width="300"
                  height="650"
                  decoding="async"
                  :class="{ 'is-active': activeSite === 1 }"
                  :aria-hidden="activeSite !== 1"
                  :alt="
                    activeSite === 1
                      ? sites[1].name +
                        ' website, designed and built by MaddoxSites'
                      : ''
                  "
                /><img
                  class="ms-shot"
                  src="/maddox-home/bluecollar-m.svg"
                  width="300"
                  height="650"
                  decoding="async"
                  :class="{ 'is-active': activeSite === 2 }"
                  :aria-hidden="activeSite !== 2"
                  :alt="
                    activeSite === 2
                      ? sites[2].name +
                        ' website, designed and built by MaddoxSites'
                      : ''
                  "
                /><img
                  class="ms-shot"
                  src="/maddox-home/conrads-m.svg"
                  width="300"
                  height="650"
                  decoding="async"
                  :class="{ 'is-active': activeSite === 3 }"
                  :aria-hidden="activeSite !== 3"
                  :alt="
                    activeSite === 3
                      ? sites[3].name +
                        ' website, designed and built by MaddoxSites'
                      : ''
                  "
                /><img
                  class="ms-shot"
                  src="/maddox-home/garcia-m.svg"
                  width="300"
                  height="650"
                  decoding="async"
                  :class="{ 'is-active': activeSite === 4 }"
                  :aria-hidden="activeSite !== 4"
                  :alt="
                    activeSite === 4
                      ? sites[4].name +
                        ' website, designed and built by MaddoxSites'
                      : ''
                  "
                /><img
                  class="ms-shot"
                  src="/maddox-home/heybro-m.svg"
                  width="300"
                  height="650"
                  decoding="async"
                  :class="{ 'is-active': activeSite === 5 }"
                  :aria-hidden="activeSite !== 5"
                  :alt="
                    activeSite === 5
                      ? sites[5].name +
                        ' website, designed and built by MaddoxSites'
                      : ''
                  "
                />
              </div>
            </div>
            <p class="ms-show__caption" aria-live="polite">
              <span class="ms-live-dot" aria-hidden="true"></span
              ><span>{{ currentSite.name }}</span
              ><small>{{ currentSite.place }}</small>
            </p>
          </div>
        </div>
      </section>
      <section
        class="ms-section"
        aria-labelledby="problem-title"
        style="background: var(--ms-paper)"
      >
        <div
          class="ms-wrap"
          style="
            display: grid;
            gap: clamp(48px, 6cqw, 80px);
            align-items: center;
          "
        >
          <div
            class="ms-split"
            style="
              display: grid;
              gap: clamp(40px, 6cqw, 80px);
              align-items: center;
            "
          >
            <div data-reveal="">
              <p class="ms-eyebrow">The problem</p>
              <h2 id="problem-title" class="ms-h2" style="margin-top: 20px">
                Your business may be great.
                <span class="ms-italic">Your website should prove it.</span>
              </h2>
              <p class="ms-lead" style="margin-top: 24px">
                When a website looks outdated, loads slowly, or only lives on
                Facebook, people move on before they ever learn how good you
                are. A modern site turns that first glance into a phone call.
              </p>
              <ul class="ms-checks">
                <li>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="lucide lucide-check"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5"></path></svg
                  >Found on Google and Maps in your town
                </li>
                <li>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="lucide lucide-check"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5"></path></svg
                  >Fast and easy to use on any phone
                </li>
                <li>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="lucide lucide-check"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5"></path></svg
                  >One tap to call, book, or ask for a quote
                </li>
                <li>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="lucide lucide-check"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5"></path></svg
                  >Looks as trustworthy as the work you do
                </li>
              </ul>
            </div>
            <div data-reveal="scale" style="--d: 120ms">
              <figure
                class="ms-ba"
                :style="{ '--pos': comparison + '%' }"
                ref="comparisonElement"
              >
                <div class="ms-ba__pane" aria-hidden="true">
                  <div class="ms-old">
                    <div class="ms-old__bar">
                      YOUR BUSINESS - HOME | ABOUT | CONTACT
                    </div>
                    <div class="ms-old__h">Welcome to our Website!!</div>
                    <p class="ms-old__p">
                      We are a local business. Call us for more info. This site
                      is best viewed in Internet Explorer at 800x600. Last
                      updated 2014.
                    </p>
                    <div class="ms-old__img">[ image coming soon ]</div>
                    <span class="ms-old__btn">Click Here</span
                    ><span class="ms-old__counter">Visitors: 000417</span>
                  </div>
                </div>
                <div class="ms-ba__pane ms-ba__after" aria-hidden="true">
                  <div class="ms-new">
                    <div class="ms-new__nav">
                      <b>YOUR BUSINESS</b><i>Book now</i>
                    </div>
                    <div class="ms-new__h">
                      The best in town, <em>now easy to find.</em>
                    </div>
                    <p class="ms-new__p">
                      Fast on every phone, found on Google Maps, and one tap
                      from a call.
                    </p>
                    <span class="ms-new__cta">Get a free quote</span>
                    <div class="ms-new__row">
                      <span></span><span></span><span></span>
                    </div>
                  </div>
                </div>
                <span
                  class="ms-ba__tag"
                  aria-hidden="true"
                  style="
                    left: 16px;
                    background: rgba(0, 0, 0, 0.65);
                    color: rgb(255, 255, 255);
                  "
                  >Before</span
                ><span
                  class="ms-ba__tag"
                  aria-hidden="true"
                  style="
                    right: 16px;
                    background: rgb(61, 74, 47);
                    color: rgb(251, 248, 242);
                  "
                  >After</span
                ><input
                  class="ms-ba__range"
                  type="range"
                  min="0"
                  max="100"
                  aria-label="Compare an outdated website with a modern one"
                  v-model.number="comparison"
                  @input="stopComparisonAnimation"
                />
                <div class="ms-ba__handle" aria-hidden="true">
                  <span class="ms-ba__knob"
                    ><svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      class="lucide lucide-move-horizontal"
                    >
                      <path d="m18 8 4 4-4 4"></path>
                      <path d="M2 12h20"></path>
                      <path d="m6 8-4 4 4 4"></path></svg
                  ></span>
                </div>
                <figcaption class="sr-only">
                  Illustration comparing an outdated small business website with
                  a modern one.
                </figcaption>
              </figure>
              <p
                class="ms-muted"
                style="
                  font-size: 13.12px;
                  margin-top: 14.4px;
                  text-align: center;
                "
              >
                Drag to compare. Illustration, not a client site.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section
        class="ms-section"
        aria-labelledby="services-title"
        style="background: var(--ms-cream)"
      >
        <div class="ms-wrap">
          <div
            style="
              display: flex;
              flex-wrap: wrap;
              align-items: end;
              justify-content: space-between;
              gap: 24px;
              margin-bottom: clamp(40px, 5cqw, 64px);
            "
          >
            <div data-reveal="">
              <p class="ms-eyebrow">What we do</p>
              <h2
                id="services-title"
                class="ms-h2"
                style="margin-top: 20px; max-width: 640px"
              >
                Everything your business needs to
                <span class="ms-italic">grow online.</span>
              </h2>
            </div>
            <RouterLink class="ms-link" data-reveal="fade" to="/contact"
              >View all services
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-arrow-up-right"
                aria-hidden="true"
              >
                <path d="M7 7h10v10"></path>
                <path d="M7 17 17 7"></path></svg
            ></RouterLink>
          </div>
          <div class="ms-services">
            <RouterLink
              class="ms-svc"
              data-reveal=""
              style="--d: 0ms"
              to="/contact"
              ><span class="ms-svc__num" aria-hidden="true">01</span>
              <div>
                <h3 class="ms-svc__title">Custom Website Design</h3>
                <p class="ms-svc__why">
                  Beautiful, conversion-focused websites that represent your
                  brand and bring in customers.
                </p>
              </div>
              <ul
                class="ms-svc__list"
                aria-label="What you get with Custom Website Design"
              >
                <li>Hand-coded, not templated</li>
                <li>Mobile-first and fast on any phone</li>
                <li>Built for local search from day one</li>
              </ul>
              <span class="ms-svc__arrow" aria-hidden="true"
                ><svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-arrow-up-right"
                >
                  <path d="M7 7h10v10"></path>
                  <path d="M7 17 17 7"></path></svg></span></RouterLink
            ><RouterLink
              class="ms-svc"
              data-reveal=""
              style="--d: 80ms"
              to="/contact"
              ><span class="ms-svc__num" aria-hidden="true">02</span>
              <div>
                <h3 class="ms-svc__title">Website Management</h3>
                <p class="ms-svc__why">
                  Keep your site secure, updated, and performing at its best,
                  without lifting a finger.
                </p>
              </div>
              <ul
                class="ms-svc__list"
                aria-label="What you get with Website Management"
              >
                <li>Hosting, security and backups</li>
                <li>Content edits when you need them</li>
                <li>Flat monthly pricing, no surprises</li>
              </ul>
              <span class="ms-svc__arrow" aria-hidden="true"
                ><svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-arrow-up-right"
                >
                  <path d="M7 7h10v10"></path>
                  <path d="M7 17 17 7"></path></svg></span></RouterLink
            ><RouterLink
              class="ms-svc"
              data-reveal=""
              style="--d: 160ms"
              to="/contact"
              ><span class="ms-svc__num" aria-hidden="true">03</span>
              <div>
                <h3 class="ms-svc__title">SEO &amp; Local Marketing</h3>
                <p class="ms-svc__why">
                  Get found by the people in your area who are already searching
                  for what you do.
                </p>
              </div>
              <ul
                class="ms-svc__list"
                aria-label="What you get with SEO &amp; Local Marketing"
              >
                <li>Google Business Profile optimization</li>
                <li>Schema markup and on-page local SEO</li>
                <li>Keyword strategy for your city and county</li>
              </ul>
              <span class="ms-svc__arrow" aria-hidden="true"
                ><svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-arrow-up-right"
                >
                  <path d="M7 7h10v10"></path>
                  <path d="M7 17 17 7"></path></svg></span></RouterLink
            ><RouterLink
              class="ms-svc"
              data-reveal=""
              style="--d: 240ms"
              to="/contact"
              ><span class="ms-svc__num" aria-hidden="true">04</span>
              <div>
                <h3 class="ms-svc__title">Brand Strategy &amp; Consulting</h3>
                <p class="ms-svc__why">
                  Build a cohesive brand identity that resonates with the
                  customers you want.
                </p>
              </div>
              <ul
                class="ms-svc__list"
                aria-label="What you get with Brand Strategy &amp; Consulting"
              >
                <li>Brand positioning</li>
                <li>Target audience profiles</li>
                <li>Visual identity guidance</li>
              </ul>
              <span class="ms-svc__arrow" aria-hidden="true"
                ><svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-arrow-up-right"
                >
                  <path d="M7 7h10v10"></path>
                  <path d="M7 17 17 7"></path></svg></span
            ></RouterLink>
          </div>
        </div>
      </section>
      <section
        id="work"
        class="ms-section"
        aria-labelledby="work-title"
        style="background: var(--ms-paper); scroll-margin-top: 40px"
      >
        <span class="ms-cursor" aria-hidden="true">Visit</span>
        <div class="ms-wrap">
          <div
            data-reveal=""
            style="text-align: center; margin-bottom: clamp(56px, 7cqw, 96px)"
          >
            <p class="ms-eyebrow ms-eyebrow--center">Selected work</p>
            <h2 id="work-title" class="ms-h2" style="margin-top: 20px">
              Real businesses. <span class="ms-italic">Real websites.</span>
            </h2>
            <p class="ms-lead" style="margin: 20px auto 0px">
              Every project below is live today. Start with our newest, then tap
              any site to visit the real thing.
            </p>
          </div>
          <article class="ms-spot ms-grain" aria-labelledby="spot-scoops">
            <span class="ms-spot__glow" aria-hidden="true"></span>
            <div class="ms-spot__copy" data-reveal="">
              <p class="ms-spot__kicker">
                Featured project<span class="ms-spot__new">New</span>
              </p>
              <h3 id="spot-scoops" class="ms-spot__title">
                Wilmore <em>Scoops &amp; Slices</em>
              </h3>
              <p class="ms-spot__tag">
                A historic Wilmore soda fountain, brought to life online.
              </p>
              <div class="ms-case__meta">
                <span class="ms-chip ms-chip--dark">Custom website</span
                ><span class="ms-chip ms-chip--dark">Wilmore, KY</span>
              </div>
              <p class="ms-spot__text">
                A brand-new ice cream and pizza shop opened at the old soda
                fountain inside the historic Sims’ Drug Store on Main Street. We
                built a custom website around the building itself: its retro
                counter, its real photos and its story, with the full menu,
                hours and one-tap calling built right in.
              </p>
              <div class="ms-spot__actions">
                <RouterLink class="ms-btn ms-btn--gold" to="/contact"
                  >View the case study<svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="lucide lucide-arrow-right"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14"></path>
                    <path d="m12 5 7 7-7 7"></path></svg></RouterLink
                ><RouterLink class="ms-link ms-link--light" to="/contact"
                  >Visit the live site
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="lucide lucide-arrow-up-right"
                    aria-hidden="true"
                  >
                    <path d="M7 7h10v10"></path>
                    <path d="M7 17 17 7"></path></svg
                  ><span class="sr-only"></span
                ></RouterLink>
              </div>
            </div>
            <RouterLink
              class="ms-spot__stage"
              data-reveal="frame"
              data-cursor="View case"
              aria-label="Read the Wilmore Scoops &amp; Slices case study"
              to="/contact"
              ><div class="ms-case__frame">
                <div class="ms-browser__bar" aria-hidden="true">
                  <span class="ms-browser__dots"><i></i><i></i><i></i></span
                  ><span class="ms-browser__url"
                    >wilmorescoopsandslices.com</span
                  >
                </div>
                <div class="ms-case__img">
                  <img
                    src="/maddox-home/scoops-d.svg"
                    alt="Wilmore Scoops &amp; Slices website, designed and built by MaddoxSites"
                    width="1200"
                    height="750"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
              <div
                class="ms-case__phone ms-spot__phone"
                aria-hidden="true"
                data-parallax="26"
              >
                <img
                  src="/maddox-home/scoops-m.svg"
                  alt=""
                  width="300"
                  height="650"
                  loading="lazy"
                  decoding="async"
                /></div
            ></RouterLink>
          </article>
          <div class="ms-work" style="margin-top: clamp(80px, 10cqw, 128px)">
            <article class="ms-case">
              <RouterLink
                class="ms-case__media"
                data-cursor="Visit site"
                data-reveal="scale"
                aria-label="Visit the live McCoy-Tirey Masonry website"
                to="/contact"
                ><div class="ms-case__frame">
                  <div class="ms-browser__bar" aria-hidden="true">
                    <span class="ms-browser__dots"><i></i><i></i><i></i></span
                    ><span class="ms-browser__url">mccoytirey.com</span>
                  </div>
                  <div class="ms-case__img">
                    <img
                      src="/maddox-home/mccoy-d.svg"
                      alt="McCoy-Tirey Masonry homepage"
                      width="1200"
                      height="750"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
                <div
                  class="ms-case__phone"
                  aria-hidden="true"
                  data-parallax="22"
                >
                  <img
                    src="/maddox-home/mccoy-m.svg"
                    alt=""
                    width="300"
                    height="650"
                    loading="lazy"
                    decoding="async"
                  /></div
              ></RouterLink>
              <div data-reveal="" style="--d: 120ms">
                <div class="ms-case__meta">
                  <span class="ms-chip">Masonry contractor</span
                  ><span class="ms-chip ms-chip--gold">Nicholasville, KY</span>
                </div>
                <h3 class="ms-case__title">McCoy-Tirey Masonry</h3>
                <p class="ms-case__text">
                  A family-owned masonry contractor needed a website that built
                  trust and showcased their craftsmanship. We delivered a modern
                  site with a CRM-connected quote form and a gallery that turns
                  visitors into qualified leads.
                </p>
                <ul class="ms-case__built">
                  <li>Quote form wired straight into their CRM</li>
                  <li>Project gallery that shows the craftsmanship</li>
                  <li>Local SEO for Nicholasville and Jessamine County</li>
                </ul>
                <RouterLink
                  class="ms-link"
                  style="margin-top: 28px"
                  to="/contact"
                  >Visit mccoytirey.com
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="lucide lucide-arrow-up-right"
                    aria-hidden="true"
                  >
                    <path d="M7 7h10v10"></path>
                    <path d="M7 17 17 7"></path></svg
                  ><span class="sr-only"></span
                ></RouterLink>
              </div>
            </article>
            <article class="ms-case">
              <RouterLink
                class="ms-case__media"
                data-cursor="Visit site"
                data-reveal="scale"
                aria-label="Visit the live Blue Collar Concrete Coatings website"
                to="/contact"
                ><div class="ms-case__frame">
                  <div class="ms-browser__bar" aria-hidden="true">
                    <span class="ms-browser__dots"><i></i><i></i><i></i></span
                    ><span class="ms-browser__url"
                      >bluecollarconcretecoatins.com</span
                    >
                  </div>
                  <div class="ms-case__img">
                    <img
                      src="/maddox-home/bluecollar-d.svg"
                      alt="Blue Collar Concrete Coatings homepage"
                      width="1200"
                      height="750"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
                <div
                  class="ms-case__phone"
                  aria-hidden="true"
                  data-parallax="22"
                >
                  <img
                    src="/maddox-home/bluecollar-m.svg"
                    alt=""
                    width="300"
                    height="650"
                    loading="lazy"
                    decoding="async"
                  /></div
              ></RouterLink>
              <div data-reveal="" style="--d: 120ms">
                <div class="ms-case__meta">
                  <span class="ms-chip">Epoxy and concrete coatings</span
                  ><span class="ms-chip ms-chip--gold">Winchester, KY</span>
                </div>
                <h3 class="ms-case__title">Blue Collar Concrete Coatings</h3>
                <p class="ms-case__text">
                  Epoxy and concrete coating specialists needed a website that
                  proved their expertise. We built a conversion-focused site
                  with strong visuals, certifications front and center, and an
                  instant inspection request.
                </p>
                <ul class="ms-case__built">
                  <li>Certifications and trust signals above the fold</li>
                  <li>One-tap free inspection request</li>
                  <li>Service pages for every coating type</li>
                </ul>
                <RouterLink
                  class="ms-link"
                  style="margin-top: 28px"
                  to="/contact"
                  >Visit bluecollarconcretecoatins.com
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="lucide lucide-arrow-up-right"
                    aria-hidden="true"
                  >
                    <path d="M7 7h10v10"></path>
                    <path d="M7 17 17 7"></path></svg
                  ><span class="sr-only"></span
                ></RouterLink>
              </div>
            </article>
            <article class="ms-case">
              <RouterLink
                class="ms-case__media"
                data-cursor="Visit site"
                data-reveal="scale"
                aria-label="Visit the live Conrad's Outdoor Solutions website"
                to="/contact"
                ><div class="ms-case__frame">
                  <div class="ms-browser__bar" aria-hidden="true">
                    <span class="ms-browser__dots"><i></i><i></i><i></i></span
                    ><span class="ms-browser__url">conradsllc.com</span>
                  </div>
                  <div class="ms-case__img">
                    <img
                      src="/maddox-home/conrads-d.svg"
                      alt="Conrad's Outdoor Solutions homepage"
                      width="1200"
                      height="750"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
                <div
                  class="ms-case__phone"
                  aria-hidden="true"
                  data-parallax="22"
                >
                  <img
                    src="/maddox-home/conrads-m.svg"
                    alt=""
                    width="300"
                    height="650"
                    loading="lazy"
                    decoding="async"
                  /></div
              ></RouterLink>
              <div data-reveal="" style="--d: 120ms">
                <div class="ms-case__meta">
                  <span class="ms-chip">Hardscaping and outdoor living</span
                  ><span class="ms-chip ms-chip--gold">Imperial, PA</span>
                </div>
                <h3 class="ms-case__title">Conrad's Outdoor Solutions</h3>
                <p class="ms-case__text">
                  Hardscaping and outdoor living experts needed a website that
                  justified their premium price point. We delivered a
                  portfolio-driven site that highlights their freeze-thaw
                  expertise and a 3D design consultation funnel.
                </p>
                <ul class="ms-case__built">
                  <li>3D design consultation booking flow</li>
                  <li>Detailed service pages and case studies</li>
                  <li>Image-rich portfolio of finished projects</li>
                </ul>
                <RouterLink
                  class="ms-link"
                  style="margin-top: 28px"
                  to="/contact"
                  >Visit conradsllc.com
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="lucide lucide-arrow-up-right"
                    aria-hidden="true"
                  >
                    <path d="M7 7h10v10"></path>
                    <path d="M7 17 17 7"></path></svg
                  ><span class="sr-only"></span
                ></RouterLink>
              </div>
            </article>
          </div>
          <div
            class="ms-mini-grid"
            style="margin-top: clamp(64px, 8cqw, 112px)"
          >
            <RouterLink
              class="ms-mini ms-case__media"
              data-cursor="Visit site"
              data-reveal=""
              style="--d: 0ms"
              to="/contact"
              ><div class="ms-case__frame">
                <div class="ms-browser__bar" aria-hidden="true">
                  <span class="ms-browser__dots"><i></i><i></i><i></i></span
                  ><span class="ms-browser__url"
                    >garciaandsonconstruction.com</span
                  >
                </div>
                <div class="ms-case__img">
                  <img
                    src="/maddox-home/garcia-d.svg"
                    alt="Garcia &amp; Son Construction homepage"
                    width="1200"
                    height="750"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
              <div class="ms-mini__body">
                <div>
                  <b>Garcia &amp; Son Construction</b
                  ><span>Construction · Nicholasville, KY</span>
                </div>
                <span class="ms-svc__arrow" aria-hidden="true"
                  ><svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="lucide lucide-arrow-up-right"
                  >
                    <path d="M7 7h10v10"></path>
                    <path d="M7 17 17 7"></path></svg
                ></span>
              </div>
              <span class="sr-only"></span></RouterLink
            ><RouterLink
              class="ms-mini ms-case__media"
              data-cursor="Visit site"
              data-reveal=""
              style="--d: 100ms"
              to="/contact"
              ><div class="ms-case__frame">
                <div class="ms-browser__bar" aria-hidden="true">
                  <span class="ms-browser__dots"><i></i><i></i><i></i></span
                  ><span class="ms-browser__url">heybroclub.com</span>
                </div>
                <div class="ms-case__img">
                  <img
                    src="/maddox-home/heybro-d.svg"
                    alt="Hey Bro Club homepage"
                    width="1200"
                    height="750"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
              <div class="ms-mini__body">
                <div>
                  <b>Hey Bro Club</b
                  ><span>Brotherhood ministry · Faith-driven ministry</span>
                </div>
                <span class="ms-svc__arrow" aria-hidden="true"
                  ><svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="lucide lucide-arrow-up-right"
                  >
                    <path d="M7 7h10v10"></path>
                    <path d="M7 17 17 7"></path></svg
                ></span>
              </div>
              <span class="sr-only"></span
            ></RouterLink>
          </div>
          <div
            data-reveal="fade"
            style="text-align: center; margin-top: clamp(48px, 6cqw, 72px)"
          >
            <RouterLink class="ms-btn ms-btn--ghost" to="/contact"
              >See the full portfolio<svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-arrow-right"
                aria-hidden="true"
              >
                <path d="M5 12h14"></path>
                <path d="m12 5 7 7-7 7"></path></svg
            ></RouterLink>
          </div>
        </div>
      </section>
      <section class="ms-facts" aria-label="At a glance">
        <div class="ms-wrap ms-facts__grid">
          <div class="ms-fact" data-reveal="fade" style="--d: 0ms">
            <b>$899</b><span>Flat-rate sites from</span>
          </div>
          <div class="ms-fact" data-reveal="fade" style="--d: 90ms">
            <b>2–4 weeks</b><span>Typical launch time</span>
          </div>
          <div class="ms-fact" data-reveal="fade" style="--d: 180ms">
            <b>5 stars</b><span>Rated on Google</span>
          </div>
          <div class="ms-fact" data-reveal="fade" style="--d: 270ms">
            <b>Wilmore, KY</b><span>Home base</span>
          </div>
        </div>
      </section>
      <section class="ms-section ms-dark" aria-labelledby="process-title">
        <div class="ms-wrap">
          <div
            data-reveal=""
            style="display: grid; gap: 24px; max-width: 704px"
          >
            <p class="ms-eyebrow">How it works</p>
            <h2 id="process-title" class="ms-h2">
              A clear process,
              <span
                style="
                  font-style: italic;
                  font-weight: 400;
                  color: var(--ms-gold);
                "
                >start to finish.</span
              >
            </h2>
            <p class="ms-lead">
              You always know what is happening, what it costs, and when it will
              be done.
            </p>
          </div>
          <div class="ms-steps" ref="stepsElement">
            <div class="ms-steps__rail" aria-hidden="true">
              <i :style="{ '--p': processProgress }"></i>
            </div>
            <ol>
              <li
                class="ms-step"
                :class="{
                  'is-on': processProgress >= 0.06 || processProgress >= 0.999,
                }"
              >
                <span class="ms-step__dot" aria-hidden="true">1</span>
                <h3 class="ms-step__title">Discover</h3>
                <p class="ms-step__text">
                  We learn about your business, your goals, and your customers,
                  then map out a clear plan and timeline before any work begins.
                </p>
              </li>
              <li
                class="ms-step"
                :class="{
                  'is-on': processProgress >= 0.26 || processProgress >= 0.999,
                }"
              >
                <span class="ms-step__dot" aria-hidden="true">2</span>
                <h3 class="ms-step__title">Design</h3>
                <p class="ms-step__text">
                  We craft a custom design around your brand and the way your
                  customers actually look for you.
                </p>
              </li>
              <li
                class="ms-step"
                :class="{
                  'is-on':
                    processProgress >= 0.45999999999999996 ||
                    processProgress >= 0.999,
                }"
              >
                <span class="ms-step__dot" aria-hidden="true">3</span>
                <h3 class="ms-step__title">Build</h3>
                <p class="ms-step__text">
                  We hand-code your site for speed, mobile, and local SEO, using
                  modern, secure technology.
                </p>
              </li>
              <li
                class="ms-step"
                :class="{
                  'is-on':
                    processProgress >= 0.6599999999999999 ||
                    processProgress >= 0.999,
                }"
              >
                <span class="ms-step__dot" aria-hidden="true">4</span>
                <h3 class="ms-step__title">Refine</h3>
                <p class="ms-step__text">
                  You review everything and we adjust until it fits your vision.
                  Most small business sites launch in 2 to 4 weeks.
                </p>
              </li>
              <li
                class="ms-step"
                :class="{
                  'is-on': processProgress >= 0.86 || processProgress >= 0.999,
                }"
              >
                <span class="ms-step__dot" aria-hidden="true">5</span>
                <h3 class="ms-step__title">Launch &amp; grow</h3>
                <p class="ms-step__text">
                  We take the site live and keep supporting it, with optional
                  monthly management and local marketing when you want help
                  growing.
                </p>
              </li>
            </ol>
          </div>
          <div data-reveal="fade" style="margin-top: 48px">
            <RouterLink class="ms-btn ms-btn--gold" to="/contact"
              >Start with a free audit<svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-arrow-right"
                aria-hidden="true"
              >
                <path d="M5 12h14"></path>
                <path d="m12 5 7 7-7 7"></path></svg
            ></RouterLink>
          </div>
        </div>
      </section>
      <section
        class="ms-section"
        aria-labelledby="reviews-title"
        style="background: var(--ms-cream)"
      >
        <div
          class="ms-wrap ms-split"
          style="display: grid; gap: clamp(40px, 6cqw, 80px)"
        >
          <div data-reveal="">
            <p class="ms-eyebrow">Kind words</p>
            <h2 id="reviews-title" class="ms-h2" style="margin-top: 20px">
              5-star rated <span class="ms-italic">on Google.</span>
            </h2>
            <p class="ms-lead" style="margin-top: 20px">
              Rated by Kentucky small business owners we have built for.
            </p>
            <RouterLink class="ms-link" style="margin-top: 28px" to="/contact"
              >Read all reviews
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-arrow-up-right"
                aria-hidden="true"
              >
                <path d="M7 7h10v10"></path>
                <path d="M7 17 17 7"></path></svg
            ></RouterLink>
          </div>
          <div data-reveal="" style="--d: 120ms">
            <div class="ms-quote">
              <span class="ms-quote__mark" aria-hidden="true">“</span>
              <blockquote
                :key="activeReview"
                class="ms-quote__text is-swap"
                id="ms-review-panel"
                role="tabpanel"
                aria-live="polite"
              >
                {{ currentReview.text }}
              </blockquote>
              <div class="ms-quote__who">
                <span class="ms-quote__avatar" aria-hidden="true">{{
                  reviewInitials
                }}</span>
                <div>
                  <div style="font-weight: 700; color: var(--ms-ink)">
                    {{ currentReview.name }}
                  </div>
                  <div class="ms-muted" style="font-size: 14.4px">
                    <span class="ms-stars" aria-label="5 out of 5 stars"
                      >★★★★★</span
                    >
                    &nbsp;Google review
                  </div>
                </div>
              </div>
              <div
                class="ms-quote__tabs"
                role="tablist"
                aria-label="Client reviews"
                @keydown.right.prevent="changeReview(1)"
                @keydown.left.prevent="changeReview(-1)"
              >
                <button
                  type="button"
                  role="tab"
                  class="ms-quote__tab"
                  :aria-selected="activeReview === 0"
                  aria-controls="ms-review-panel"
                  :tabindex="activeReview === 0 ? 0 : -1"
                  @click="activeReview = 0"
                >
                  Jacob Tipton</button
                ><button
                  type="button"
                  role="tab"
                  class="ms-quote__tab"
                  :aria-selected="activeReview === 1"
                  aria-controls="ms-review-panel"
                  :tabindex="activeReview === 1 ? 0 : -1"
                  @click="activeReview = 1"
                >
                  Braxton Pittman</button
                ><button
                  type="button"
                  role="tab"
                  class="ms-quote__tab"
                  :aria-selected="activeReview === 2"
                  aria-controls="ms-review-panel"
                  :tabindex="activeReview === 2 ? 0 : -1"
                  @click="activeReview = 2"
                >
                  Kiley Hughbanks
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        class="ms-section"
        aria-labelledby="mission-title"
        style="background: var(--ms-paper)"
      >
        <div class="ms-wrap">
          <div class="ms-mission" data-reveal="scale">
            <p class="ms-eyebrow">Why MaddoxSites</p>
            <h2
              id="mission-title"
              class="ms-h2"
              style="margin-top: 20px; max-width: 736px"
            >
              We lift up businesses
              <span
                style="
                  font-style: italic;
                  font-weight: 400;
                  color: var(--ms-gold);
                "
                >to lift up people.</span
              >
            </h2>
            <p
              style="
                margin-top: 24px;
                max-width: 640px;
                line-height: 1.8;
                color: rgb(226, 220, 205);
                font-size: 17.6px;
              "
            >
              MaddoxSitesCo is a Christian-owned agency in Wilmore, Kentucky. We
              believe in stewarding your business well, and we help businesses
              grow through honest work, strategic thinking, and exceptional
              service. No outsourced template farms, no ticket queues, no
              surprise upsells.
            </p>
            <blockquote class="ms-mission__verse">
              “Whatever you do, work at it with all your heart, as working for
              the Lord.”<cite>Colossians 3:23</cite>
            </blockquote>
            <div class="ms-values">
              <div class="ms-value">
                <h3>Hand-coded, not templated</h3>
                <p>
                  Every site is hand-coded for speed and structured for local
                  SEO. Slow template-builder sites lose ground on phones, and
                  Google uses page speed as a ranking signal.
                </p>
              </div>
              <div class="ms-value">
                <h3>Local SEO that wins the 3-pack</h3>
                <p>
                  Every build includes Google Business Profile optimization,
                  schema markup, citation work, and on-page SEO targeting your
                  city and county.
                </p>
              </div>
              <div class="ms-value">
                <h3>Flat-rate, no surprises</h3>
                <p>
                  Websites start at $899 with transparent flat-rate packages and
                  optional monthly management. You always know what you are
                  paying for.
                </p>
              </div>
              <div class="ms-value">
                <h3>Built by Kentuckians</h3>
                <p>
                  We live here and shop at the businesses we build for. That
                  local knowledge shows up in your content, and Google rewards
                  it.
                </p>
              </div>
              <div class="ms-value">
                <h3>Faith-driven, integrity-first</h3>
                <p>
                  We do what we say, we honor our quotes, and we never run
                  high-pressure sales. Your business and your trust are gifts we
                  take seriously.
                </p>
              </div>
              <div class="ms-value">
                <h3>Mobile-first, always</h3>
                <p>
                  Most local searches happen on phones, so we design for the
                  phone first: tap targets sized right, readable type, and forms
                  that work with one thumb.
                </p>
              </div>
            </div>
            <div style="margin-top: 40px">
              <RouterLink class="ms-btn ms-btn--light" to="/contact"
                >Learn more about us<svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-arrow-right"
                  aria-hidden="true"
                >
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path></svg
              ></RouterLink>
            </div>
          </div>
        </div>
      </section>
      <section
        id="locations"
        class="ms-section--tight"
        aria-labelledby="cities-title"
        style="background: var(--ms-paper); padding-top: 0px"
      >
        <div class="ms-wrap">
          <div
            class="ms-split"
            style="display: grid; gap: 32px; align-items: start"
          >
            <div data-reveal="">
              <p class="ms-eyebrow">Where we work</p>
              <h2
                id="cities-title"
                class="ms-h2"
                style="margin-top: 20px; font-size: clamp(30.4px, 3.6cqw, 44px)"
              >
                Kentucky cities we serve
              </h2>
              <p class="ms-body" style="margin-top: 16px; max-width: 480px">
                Based in Wilmore, in the heart of the Bluegrass, we build
                websites and run local SEO for small businesses across Central
                Kentucky and beyond. Pick your city to see how we help local
                businesses rank in Google search and Maps.
              </p>
            </div>
            <div data-reveal="" style="--d: 100ms">
              <nav class="ms-cities" aria-label="Kentucky service areas">
                <RouterLink class="ms-city" to="/contact"
                  >Lexington <small>Fayette Co.</small></RouterLink
                ><RouterLink class="ms-city" to="/contact"
                  >Nicholasville <small>Jessamine Co.</small></RouterLink
                ><RouterLink class="ms-city" to="/contact"
                  >Wilmore <small>Our hometown</small></RouterLink
                ><RouterLink class="ms-city" to="/contact"
                  >Richmond <small>Madison Co.</small></RouterLink
                ><RouterLink class="ms-city" to="/contact"
                  >Winchester <small>Clark Co.</small></RouterLink
                ><RouterLink class="ms-city" to="/contact"
                  >Harrodsburg <small>Mercer Co.</small></RouterLink
                ><RouterLink class="ms-city" to="/contact"
                  >Mt. Sterling <small>Montgomery Co.</small></RouterLink
                ><RouterLink class="ms-city" to="/contact"
                  >Versailles <small>Woodford Co.</small></RouterLink
                ><RouterLink class="ms-city" to="/contact"
                  >Georgetown <small>Scott Co.</small></RouterLink
                ><RouterLink class="ms-city" to="/contact"
                  >Danville <small>Boyle Co.</small></RouterLink
                ><RouterLink class="ms-city" to="/contact"
                  >Frankfort <small>Franklin Co.</small></RouterLink
                ><RouterLink class="ms-city" to="/contact"
                  >Berea <small>Madison Co.</small></RouterLink
                >
              </nav>
              <p class="ms-muted" style="margin-top: 20px; font-size: 14.72px">
                Don't see your city? We serve all 422 cities and towns across
                Kentucky, from Louisville and Bowling Green to the Appalachian
                foothills.
                <RouterLink
                  class="ms-link"
                  style="font-size: inherit"
                  to="/contact"
                  >Tell us where you are</RouterLink
                >
              </p>
            </div>
          </div>
        </div>
      </section>
      <section
        class="ms-section"
        aria-labelledby="rank-title"
        style="background: var(--ms-cream)"
      >
        <div class="ms-wrap">
          <div
            class="ms-split"
            style="
              display: grid;
              gap: clamp(32px, 5cqw, 64px);
              align-items: start;
            "
          >
            <div data-reveal="" style="position: sticky; top: 110px">
              <p class="ms-eyebrow">Local SEO in 2026</p>
              <h2
                id="rank-title"
                class="ms-h2"
                style="
                  margin-top: 20px;
                  font-size: clamp(30.4px, 3.6cqw, 46.4px);
                "
              >
                What it actually takes to rank in Kentucky in 2026
              </h2>
              <p class="ms-pull" style="margin-top: 32px">
                The websites that ranked in 2022 are getting buried in 2026,
                because the bar has moved.
              </p>
            </div>
            <div class="ms-article" data-reveal="" style="--d: 100ms">
              <p>
                The local SEO landscape has changed enormously in the last two
                years. Google now uses mobile page speed, Core Web Vitals,
                structured data, and hyperlocal content depth as primary ranking
                factors for the "near me" and "[service] [city] KY" searches
                that bring you customers. The websites that ranked in 2022 are
                getting buried in 2026, not because they did anything wrong, but
                because the bar has moved.
              </p>
              <p>
                Here is what actually moves the needle for a Kentucky small
                business website right now. First, page speed. Your site needs
                to load in under two seconds on a mid-range Android phone over a
                4G connection. If it doesn't, Google ranks faster competitors
                above you regardless of your reviews or content. Second,
                structured data. Your site needs LocalBusiness schema, FAQ
                schema, and review schema properly implemented in JSON-LD. This
                is what makes your business show up with rich result
                enhancements in Google search. Third, on-page local relevance.
                Your pages need to reference your specific city, county,
                neighborhoods, and landmarks in natural English: not stuffed,
                but meaningfully integrated. Fourth, Google Business Profile
                alignment. Your GBP listing, your website's NAP (name, address,
                phone), and your citations across the web all need to match
                exactly. Any inconsistency causes Google to lose confidence in
                your business.
              </p>
              <p>
                Every website we build for a Kentucky business hits all four of
                those marks by default. That is not an upsell; that is the
                baseline. Then we layer in industry-specific conversion
                optimization, mobile-first UX, ongoing performance monitoring,
                and a content strategy that keeps your local relevance fresh.
                That is how a Kentucky small business actually competes in 2026.
              </p>
              <p>
                If you have been wondering why your current website isn't
                bringing in leads, even though your service is great and your
                reviews are strong, this is almost certainly the answer. The
                good news is that fixing it is not as expensive or as hard as
                you've been told. Let's talk.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section
        class="ms-section"
        aria-labelledby="faq-title"
        style="background: var(--ms-paper)"
      >
        <div class="ms-wrap ms-wrap--narrow">
          <div data-reveal="" style="text-align: center; margin-bottom: 48px">
            <p class="ms-eyebrow ms-eyebrow--center">Questions</p>
            <h2 id="faq-title" class="ms-h2" style="margin-top: 20px">
              Frequently asked questions
            </h2>
          </div>
          <div class="ms-faq" data-reveal="">
            <details open="">
              <summary>
                <h3 style="font: inherit; color: inherit">
                  How much does a website cost in Kentucky?
                </h3>
                <span class="ms-faq__icon" aria-hidden="true"></span>
              </summary>
              <p class="ms-faq__a">
                MaddoxSites offers flat-rate small business websites starting at
                $899. Most Kentucky small business websites fall between $899
                and $1,200 depending on pages and features, with optional
                monthly partnership plans for businesses that want us handling
                their marketing too.
              </p>
            </details>
            <details>
              <summary>
                <h3 style="font: inherit; color: inherit">
                  What areas do you serve?
                </h3>
                <span class="ms-faq__icon" aria-hidden="true"></span>
              </summary>
              <p class="ms-faq__a">
                MaddoxSites is based in Wilmore, Kentucky and proudly serves
                Nicholasville, Lexington, Richmond, Harrodsburg, Winchester,
                Mount Sterling, and the entire Central Kentucky / Bluegrass
                region. We work remotely with clients statewide and nationwide.
              </p>
            </details>
            <details>
              <summary>
                <h3 style="font: inherit; color: inherit">
                  How long does it take to build a website?
                </h3>
                <span class="ms-faq__icon" aria-hidden="true"></span>
              </summary>
              <p class="ms-faq__a">
                Most small business websites launch in 2 to 4 weeks. Larger
                sites with e-commerce, custom integrations, or many pages may
                take 6 to 8 weeks. We provide a clear timeline before any work
                begins.
              </p>
            </details>
            <details>
              <summary>
                <h3 style="font: inherit; color: inherit">
                  Do you offer local SEO?
                </h3>
                <span class="ms-faq__icon" aria-hidden="true"></span>
              </summary>
              <p class="ms-faq__a">
                Yes. Every MaddoxSites build includes on-page SEO, Google
                Business Profile optimization, schema markup, and local keyword
                targeting so customers find you in Google Search and Google
                Maps.
              </p>
            </details>
            <details>
              <summary>
                <h3 style="font: inherit; color: inherit">
                  Do you offer ongoing website management?
                </h3>
                <span class="ms-faq__icon" aria-hidden="true"></span>
              </summary>
              <p class="ms-faq__a">
                Yes. We offer monthly website management plans that include
                hosting, updates, security, backups, and content edits. Flat
                monthly pricing with no surprises.
              </p>
            </details>
            <details>
              <summary>
                <h3 style="font: inherit; color: inherit">
                  Will my website work on mobile phones?
                </h3>
                <span class="ms-faq__icon" aria-hidden="true"></span>
              </summary>
              <p class="ms-faq__a">
                Every website we build is fully responsive and tested on iPhone,
                Android, tablet, and desktop. Mobile-first design is standard,
                not an upgrade.
              </p>
            </details>
          </div>
        </div>
      </section>
    </div>
    <footer class="ms-footer">
      <div class="ms-wrap">
        <div class="ms-footer__intro">
          <RouterLink class="ms-brand" to="/contact"
            ><svg
              width="34"
              height="34"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M32 62 C32 48 30 36 26 24 C24 16 28 10 32 6"
                stroke="#D6C29A"
                stroke-width="1.6"
                stroke-linecap="round"
                fill="none"
              ></path>
              <path
                d="M30 22 C22 18 16 10 14 4 C20 4 28 8 32 16 C32 18 31 20 30 22 Z"
                fill="#F3EDE4"
              ></path>
              <path
                d="M32 32 C40 30 50 22 54 12 C46 12 38 16 33 26 C32 28 32 30 32 32 Z"
                fill="#D6C29A"
              ></path>
              <path
                d="M30 44 C20 42 12 36 8 28 C16 28 26 32 32 40 C31 42 31 43 30 44 Z"
                fill="#F3EDE4"
              ></path></svg
            ><span
              ><span class="ms-brand__name" style="color: rgb(251, 248, 242)"
                >MADDOXSITES</span
              ><span class="ms-brand__tag" style="color: rgb(214, 207, 191)"
                >We lift up businesses to lift up people.</span
              ></span
            ></RouterLink
          >
          <p
            style="
              margin-top: 24px;
              max-width: 416px;
              line-height: 1.75;
              color: rgb(214, 207, 191);
            "
          >
            Driven by excellence, integrity, and faith. We build professional
            websites and manage digital marketing to help small businesses grow
            online in Kentucky and nationwide.
          </p>
        </div>
      </div>
    </footer>
  </div>
</template>
<script setup>
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
} from "vue";
import data from "./maddox-home-data.json";
import { RouterLink } from "vue-router";
const sites = data.sites;

const content = ref(null);
const showcase = ref(null);
const comparisonElement = ref(null);
const stepsElement = ref(null);
const activeSite = ref(0);
const activeReview = ref(0);
const paused = ref(false);
const visible = ref(false);
const comparison = ref(56);
const processProgress = ref(0);
const currentSite = computed(() => data.sites[activeSite.value]);
const currentReview = computed(() => data.reviews[activeReview.value]);
const reviewInitials = computed(() =>
  currentReview.value.name
    .split(" ")
    .map((part) => part[0])
    .join(""),
);
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let slideTimer, comparisonFrame, scrollFrame, pointerFrame, revealTimer;
let scrollport;
const observers = [];
const cleanup = [];
function listen(target, event, handler, options) {
  target.addEventListener(event, handler, options);
  cleanup.push(() => target.removeEventListener(event, handler, options));
}
function updateAutoplay() {
  clearInterval(slideTimer);
  if (
    !paused.value &&
    visible.value &&
    !reducedMotion.matches &&
    !document.hidden
  ) {
    slideTimer = setInterval(() => {
      activeSite.value = (activeSite.value + 1) % data.sites.length;
    }, 5200);
  }
}
watch([paused, visible], updateAutoplay);
function stopComparisonAnimation() {
  cancelAnimationFrame(comparisonFrame);
}
async function changeReview(direction) {
  activeReview.value =
    (activeReview.value + direction + data.reviews.length) %
    data.reviews.length;
  await nextTick();
  content.value.querySelectorAll(".ms-quote__tab")[activeReview.value]?.focus();
}
onMounted(() => {
  const root = content.value;
  scrollport = root.closest(".wm-page-scroll");
  const reveals = [...root.querySelectorAll("[data-reveal]")];
  if (reducedMotion.matches) reveals.forEach((el) => el.classList.add("is-in"));
  else {
    const reveal = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            reveal.unobserve(entry.target);
          }
        });
      },
      { root: scrollport, rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );
    observers.push(reveal);
    reveals.forEach((el) => reveal.observe(el));
    listen(
      scrollport,
      "scroll",
      () => {
        clearTimeout(revealTimer);
        revealTimer = setTimeout(() => {
          const bounds = scrollport.getBoundingClientRect();
          reveals
            .filter((el) => !el.classList.contains("is-in"))
            .forEach((el) => {
              if (el.getBoundingClientRect().top < bounds.bottom) {
                el.classList.add("is-in");
                reveal.unobserve(el);
              }
            });
        }, 180);
      },
      { passive: true },
    );
    const compare = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        compare.disconnect();
        const start = performance.now();
        function animate(now) {
          const progress = Math.min(1, (now - start) / 1800);
          comparison.value =
            56 + Math.sin(progress * Math.PI * 2) * 16 * (1 - progress);
          if (progress < 1) comparisonFrame = requestAnimationFrame(animate);
        }
        comparisonFrame = requestAnimationFrame(animate);
      },
      { root: scrollport, threshold: 0.5 },
    );
    observers.push(compare);
    compare.observe(comparisonElement.value);
  }
  const visibility = new IntersectionObserver(
    (entries) => {
      visible.value = entries[0].isIntersecting;
    },
    { root: scrollport },
  );
  visibility.observe(showcase.value);
  observers.push(visibility);
  listen(document, "visibilitychange", updateAutoplay);
  listen(reducedMotion, "change", updateAutoplay);

  const parallax = [...root.querySelectorAll("[data-parallax]")];
  function updateScrollEffects() {
    scrollFrame = 0;
    const bounds = scrollport.getBoundingClientRect();
    const rect = stepsElement.value.getBoundingClientRect();
    processProgress.value = reducedMotion.matches
      ? 1
      : Math.max(
          0,
          Math.min(
            1,
            (bounds.height * 0.7 - (rect.top - bounds.top)) /
              (rect.height + bounds.height * 0.35),
          ),
        );
    if (
      !reducedMotion.matches &&
      root.clientWidth >= 900 &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      parallax.forEach((el) => {
        const r = el.getBoundingClientRect();
        const amount = parseFloat(el.dataset.parallax) || 24;
        el.style.setProperty(
          "--par",
          (
            ((r.top - bounds.top + r.height / 2) / bounds.height - 0.5) *
            -amount
          ).toFixed(1) + "px",
        );
      });
    }
  }
  function scheduleScroll() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScrollEffects);
  }
  listen(scrollport, "scroll", scheduleScroll, { passive: true });
  listen(window, "resize", scheduleScroll);
  updateScrollEffects();
  if (!reducedMotion.matches && window.matchMedia("(pointer: fine)").matches) {
    listen(
      window,
      "pointermove",
      (event) => {
        if (pointerFrame) cancelAnimationFrame(pointerFrame);
        pointerFrame = requestAnimationFrame(() => {
          showcase.value.style.setProperty(
            "--px",
            ((event.clientX / window.innerWidth - 0.5) * 10).toFixed(2) + "px",
          );
          showcase.value.style.setProperty(
            "--py",
            ((event.clientY / window.innerHeight - 0.5) * 8).toFixed(2) + "px",
          );
          const cursor = root.querySelector(".ms-cursor");
          if (cursor) {
            cursor.style.setProperty("--cx", event.clientX + "px");
            cursor.style.setProperty("--cy", event.clientY + "px");
            const target = event.target.closest("[data-cursor]");
            cursor.classList.toggle("is-on", !!target && root.contains(target));
            if (target) cursor.textContent = target.dataset.cursor || "Visit";
          }
        });
      },
      { passive: true },
    );
  }
});
onBeforeUnmount(() => {
  clearInterval(slideTimer);
  clearTimeout(revealTimer);
  [comparisonFrame, scrollFrame, pointerFrame].forEach(cancelAnimationFrame);
  observers.forEach((observer) => observer.disconnect());
  cleanup.forEach((fn) => fn());
});
</script>
<style src="./maddox-home.css"></style>
