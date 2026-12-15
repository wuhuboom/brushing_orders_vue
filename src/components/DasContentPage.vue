<template>
  <main class="das-page das-subpage" :class="{ 'is-content-loading': loading }" :style="{ '--wester-section-label': JSON.stringify($t('das.design.section') + ' ') }">
    <DasPageHeader :title-key="titleKey" :back-to="backTo" />
    <header v-if="introTitleKey" class="wester-document-intro">
      <img v-if="$i18n.locale === 'en' && introTitleKey === 'das.wester.commonProblem'" class="wester-faq-heading" src="/westermedia333/faq-heading.png" :alt="$t('das.home.faqs')" />
      <p v-if="introLabelKey">{{ $t(introLabelKey) }}</p>
      <h2>{{ introHeading }}<span v-if="introAccent">{{ introAccent }}</span></h2>
    </header>
    <section class="das-content-card">
      <img v-if="image" class="das-content-card__image" :src="image" alt="" />

      <div v-if="loading" class="reference-loading-block">
        <ReferenceLoading />
      </div>

      <div
        v-else-if="normalizedContent"
        ref="richTextEl"
        class="das-rich-text"
        :style="placeholderStyle"
        v-html="normalizedContent"
      ></div>

      <div v-else class="das-empty">{{ $t("das.common.noData") }}</div>
    </section>
    <WesterFooter class="das-page-copyright" />
  </main>
</template>

<script setup>
import { computed, nextTick, onMounted, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import DasPageHeader from "@/components/DasPageHeader.vue";
import ReferenceLoading from "@/components/ReferenceLoading.vue";
import WesterFooter from "@/components/WesterFooter.vue";

const props = defineProps({
  titleKey: { type: String, required: true },
  introTitleKey: String,
  introLabelKey: String,
  content: { type: String, default: "" },
  image: { type: String, default: "" },
  fallbackImage: { type: String, default: "" },
  loading: Boolean,
  backTo: { type: String, default: "/" },
  placeholderLabelKey: { type: String, default: "" },
  placeholderCount: { type: Number, default: 0 },
  placeholderAspectRatio: { type: String, default: "0.84 / 1" },
});

const { t } = useI18n();
const richTextEl = ref(null);
const imageBase = window.g?.VITE_API_IMG_URL || "";
const introTitle = computed(() => props.introTitleKey ? t(props.introTitleKey) : "");
const introAccent = computed(() =>
  props.introTitleKey === "das.wester.commonProblem"
    ? introTitle.value.match(/\s+\S+$/)?.[0] || ""
    : "",
);
const introHeading = computed(() => introAccent.value
  ? introTitle.value.slice(0, -introAccent.value.length)
  : introTitle.value
);

const absolute = (value) =>
  !value || /^(?:https?:|data:|blob:)/i.test(value)
    ? value
    : `${imageBase}${value.startsWith("/") ? "" : "/"}${value}`;

const normalizedContent = computed(() => {
  const source = String(props.content || "").trim();
  if (!source) return "";
  if (
    !/<[a-z][\s\S]*>/i.test(source) &&
    /\.(?:png|jpe?g|gif|webp|svg)(?:\?.*)?$/i.test(source)
  ) {
    return `<img src="${absolute(source)}" alt="" />`;
  }
  return source.replace(
    /(<img\b[^>]*?\bsrc=["'])([^"']+)(["'])/gi,
    (_, start, value, end) => `${start}${absolute(value)}${end}`,
  );
});

const placeholderStyle = computed(() => ({
  "--das-media-aspect": props.placeholderAspectRatio,
}));

const applyImageState = (image, frame) => {
  if (!image.complete) return;
  frame.classList.toggle("is-loaded", image.naturalWidth > 0);
  frame.classList.toggle("is-error", image.naturalWidth <= 0);
};

const groupDocumentSections = (root) => {
  if (root.querySelector(".poetic-document-card")) return;
  const faq = Boolean(root.closest(".faq-page"));
  const cleanTitle = (value) => value.trim().replace(/[.。!]$/, "").toLowerCase();
  const intro = props.introTitleKey ? cleanTitle(t(props.introTitleKey)) : "";
  const lead = Array.from(root.children).find((item) => item.textContent.trim());
  if (intro && lead && !lead.querySelector("img, video") && cleanTitle(lead.textContent) === intro) {
    lead.classList.add("wester-document-repeated-title");
  }
  const blocks = Array.from(root.children).filter((item) => item !== lead || !item.classList.contains("wester-document-repeated-title"));
  const isHeading = (element) => {
    const text = element.textContent.trim();
    return faq
      ? /^(?:[IVX]+)[.、\s]/.test(text) || /^H[1-3]$/.test(element.tagName) || element.classList.contains('reference-faq-heading')
      : /^\d+[)）]\s*/.test(text) || /^\([A-Z]\)/.test(text);
  };
  if (!blocks.some(isHeading)) return;
  let card;
  let sectionIndex = 0;
  blocks.forEach((element) => {
    if (isHeading(element)) {
      card = document.createElement("section");
      card.className = "poetic-document-card";
      card.style.setProperty("--document-section", sectionIndex++ % 7);
      root.insertBefore(card, element);
      element.classList.add("poetic-document-card__heading");
      card.append(element);
    } else if (card) {
      card.append(element);
    } else {
      element.classList.add("poetic-document-intro");
    }
  });
  root.querySelectorAll(".poetic-document-card p, .poetic-document-card__heading").forEach((element) => {
    const heading = element.classList.contains("poetic-document-card__heading");
    const pattern = heading ? /^(?:[IVX]+[.、]|\d+[)）]|\([A-Z]\))\s*/ : /^\(?\d+\.\d+\)?[)）.]?\s*/;
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    let first = walker.nextNode();
    while (first && !first.textContent.trim()) first = walker.nextNode();
    const match = first?.textContent.match(pattern);
    if (!match) return;
    const number = document.createElement("span");
    number.className = heading ? "poetic-document-card__badge" : "poetic-document-number";
    number.textContent = faq ? match[0].trim().replace(/[.、)）]$/, '') : match[0];
    first.textContent = first.textContent.slice(match[0].length);
    element.insertBefore(number, element.firstChild);
    if (!heading) {
      const copy = document.createElement("span");
      copy.className = "poetic-document-copy";
      while (number.nextSibling) copy.append(number.nextSibling);
      element.append(copy);
      element.classList.add("poetic-document-line");
    }
  });
  if (root.closest(".tc-page")) {
    root.querySelectorAll(".poetic-document-card").forEach((section) => {
      let sublist;
      Array.from(section.children).forEach((element) => {
        if (element.classList.contains("poetic-document-line")) {
          if (!sublist) {
            sublist = document.createElement("div");
            sublist.className = "wester-document-sublist";
            section.insertBefore(sublist, element);
          }
          sublist.append(element);
        } else if (sublist && element.classList.contains("reference-rich-spacer")) {
          sublist.append(element);
        } else {
          sublist = undefined;
        }
      });
    });
  }
};

const decorateRichLayout = () => {
  const root = richTextEl.value;
  if (!root?.closest(".tc-page, .faq-page, .about-page, .service-terms-page")) return;
  root.querySelectorAll("p, h1, h2, h3, .ql-code-block-container").forEach((element) => {
    if (!element.textContent.trim() && !element.querySelector("img, video")) {
      element.classList.add("reference-rich-spacer");
    }
  });
  if (root.closest(".tc-page")) {
    const blocks = Array.from(root.children);
    let sectionStart = true;
    blocks.forEach((element, index) => {
      if (element.classList.contains("ql-code-block-container")) {
        if (index > 2) element.classList.add("reference-rich-section-gap");
        sectionStart = true;
      } else if (!element.classList.contains("reference-rich-spacer")) {
        if (sectionStart && !element.querySelector(".ql-size-huge")) {
          element.classList.add("reference-rich-section-lead");
        }
        sectionStart = false;
      }
    });
  }
  if (root.closest(".faq-page")) {
    root.querySelector("p.ql-align-center:first-child")?.classList.add("reference-faq-subtitle");
    root.querySelectorAll("p:has(> .ql-size-large)").forEach((element, index) => {
      element.classList.add("reference-faq-heading");
      if (index === 0) element.classList.add("reference-faq-heading--first");
    });
  }
  if (root.closest(".about-page")) {
    let headingCount = 0;
    Array.from(root.children).forEach((element) => {
      if (/^H[1-3]$/.test(element.tagName) && !element.classList.contains("reference-rich-spacer")) {
        element.classList.add(headingCount === 0 ? "reference-about-heading" : "reference-about-section-heading");
        headingCount++;
      } else if (headingCount > 1 && element.tagName === "P") {
        element.classList.add("reference-about-section-text");
      }
    });
  }
  if (root.closest(".faq-page, .tc-page, .service-terms-page")) groupDocumentSections(root);
};

const decorateRichImages = () => {
  if (!props.placeholderLabelKey || !richTextEl.value) return;

  richTextEl.value.querySelectorAll("img").forEach((image) => {
    if (image.dataset.dasMediaDecorated === "true") return;

    image.dataset.dasMediaDecorated = "true";
    image.classList.add("das-media-image");

    const frame = document.createElement("span");
    frame.className = "das-media-frame";

    const placeholder = document.createElement("span");
    placeholder.className = "das-media-placeholder";

    placeholder.classList.add("reference-media-loading");
    placeholder.setAttribute("aria-label", t("das.common.loading"));
    placeholder.innerHTML = '<span class="reference-loading" aria-hidden="true"><i></i><i></i><i></i></span>';
    image.parentNode?.insertBefore(frame, image);
    frame.append(placeholder, image);

    image.addEventListener("load", () => {
      frame.classList.add("is-loaded");
      frame.classList.remove("is-error");
    });
    image.addEventListener("error", () => {
      frame.classList.remove("is-loaded");
      frame.classList.add("is-error");

      if (props.fallbackImage && image.dataset.fallbackApplied !== "true") {
        image.dataset.fallbackApplied = "true";
        image.src = props.fallbackImage;
      }
    });

    applyImageState(image, frame);
  });
};

watch(
  normalizedContent,
  async () => {
    await nextTick();
    decorateRichLayout();
    decorateRichImages();
  },
  { flush: "post" },
);

onMounted(async () => {
  await nextTick();
  decorateRichLayout();
  decorateRichImages();
});
</script>
