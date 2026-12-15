<template>
  <main class="das-page security-form-page">
    <DasPageHeader :title-key="sectionKey === 'das.page.loginPassword' ? 'das.wester.changePassword' : sectionKey" back-to="/profileItem" />
    <div class="poetic-security-banner">
      <img v-if="$i18n.locale === 'en' && sectionKey === 'das.page.loginPassword'" class="wester-security-heading" src="/westermedia333/password-heading.png" :alt="$t(sectionKey)" />
      <img src="/westermedia333/key.png" alt="" />
      <h2>{{ $t(sectionKey) }}</h2>
    </div>
    <form
      class="security-form"
      novalidate
      @invalid.capture.prevent
      @submit.prevent="submit"
    >
      <div class="security-form__fields">
        <h2>{{ $t("das.page.security") }}</h2>
        <label
          v-for="field in fields"
          :key="field.key"
          class="security-form__field"
        >
          <b
            ><span>{{ $t(field.label) }}</span
            ><sup v-if="field.required">*</sup></b
          >
          <div class="security-form__input">
            <PoeticGlyph
              :name="
                field.key === 'old'
                  ? 'lock'
                  : field.key === 'new'
                    ? 'key'
                    : 'shield'
              "
            />
            <input
              v-model="field.model.value"
              :type="field.visible.value ? 'text' : 'password'"
              :placeholder="$t(field.key === 'old' ? 'das.design.passwordCurrent' : field.key === 'new' ? 'das.design.passwordNew' : 'das.design.passwordConfirm')"
            />
            <button
              type="button"
              :class="{ 'is-hidden': !field.visible.value }"
              :aria-pressed="field.visible.value"
              @click="field.visible.value = !field.visible.value"
            >
              <ReferenceEye :visible="field.visible.value" />
            </button>
          </div>
        </label>
      </div>
      <div class="poetic-recovery-card">
        <h2><PoeticGlyph name="support" />{{ $t("das.auth.forgot") }}</h2>
        <p class="security-form__note">
          <span>{{ noteParts.prefix }}</span>
          <button
            v-if="noteParts.link"
            type="button"
            @click="safePush(router, '/contact')"
          >
            {{ noteParts.link }}
          </button>
        </p>
      </div>
      <button class="security-form__save">{{ $t("das.design.saveChanges") }}</button>
      <small class="security-form__copyright">
        {{ $t("das.common.copyright") }}
      </small>
    </form>
  </main>
</template>

<script setup>
import PoeticGlyph from "@/components/PoeticGlyph.vue";
import ReferenceEye from "@/components/ReferenceEye.vue";
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import { useI18n } from "vue-i18n";
import { showSuccessToast, showToast } from "vant";
import DasPageHeader from "@/components/DasPageHeader.vue";
import { safePush, safeReplace } from "@/utils/navigation";
const props = defineProps({
    sectionKey: String,
    oldKey: String,
    newKey: String,
    confirmKey: String,
    noteKey: String,
    submitter: Function,
    oldField: String,
    newField: String,
    oldRequired: { type: Boolean, default: true },
  }),
  router = useRouter(),
  { t } = useI18n(),
  oldValue = ref(""),
  newValue = ref(""),
  confirmation = ref(""),
  oldVisible = ref(false),
  newVisible = ref(false),
  confirmVisible = ref(false);
const fields = computed(() => [
  {
    key: "old",
    label: props.oldKey,
    model: oldValue,
    visible: oldVisible,
    required: props.oldRequired,
  },
  {
    key: "new",
    label: props.newKey,
    model: newValue,
    visible: newVisible,
    required: true,
  },
  {
    key: "confirm",
    label: props.confirmKey,
    model: confirmation,
    visible: confirmVisible,
    required: true,
  },
]);
const noteParts = computed(() => {
  const text = t(props.noteKey);
  const match = text.match(
    /(Customer Support\.?|客户支持。?|カスタマーサポートにお問い合わせください。?|고객 지원에 문의하세요[。.]?)$/i,
  );
  if (!match || match.index === undefined) return { prefix: text, link: "" };
  return { prefix: text.slice(0, match.index), link: match[0] };
});
const submit = async () => {
  if (!oldValue.value || !newValue.value || !confirmation.value)
    return showToast(t("das.auth.required"));
  if (newValue.value !== confirmation.value)
    return showToast(t("das.auth.passwordMismatch"));
  await props.submitter({
    [props.oldField]: oldValue.value,
    [props.newField]: newValue.value,
  });
  showSuccessToast(t("das.common.success"));
  safeReplace(router, "/profileItem");
};
</script>
