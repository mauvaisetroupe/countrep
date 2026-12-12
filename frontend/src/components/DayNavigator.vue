<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { dayDate, dayKey, dayName, parseDayKey, todayKey } from '../dayLabel'

// Jour choisi (YYYY-MM-DD), ‹ › pour la veille et le lendemain, sans
// dépasser aujourd'hui ni `min`. Avec `pickable`, un appui sur la date
// émet `open` (le parent ouvre un calendrier pour sauter plus loin).
const props = withDefaults(defineProps<{
  modelValue: string
  // Premier jour accessible (YYYY-MM-DD), sans limite par défaut
  min?: string
  pickable?: boolean
}>(), {
  min: undefined,
  pickable: true
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  open: []
}>()

const { t, locale } = useI18n()

const shift = (days: number) => {
  const date = parseDayKey(props.modelValue)
  date.setDate(date.getDate() + days)
  emit('update:modelValue', dayKey(date))
}

const isToday = computed(() => props.modelValue === todayKey())
const isFirst = computed(() => !!props.min && props.modelValue <= props.min)

const label = computed(() => {
  void locale.value
  return dayName(props.modelValue)
})

const date = computed(() => {
  void locale.value
  return dayDate(props.modelValue)
})
</script>

<template>
  <div class="flex items-center justify-between">
    <button
      type="button"
      class="flex h-10 w-10 items-center justify-center rounded-full text-2xl text-fg-secondary disabled:opacity-30"
      :disabled="isFirst"
      :aria-label="t('stats.previousDay')"
      @click="shift(-1)"
    >
      ‹
    </button>

    <button
      v-if="pickable"
      type="button"
      class="rounded-xl px-4 py-1 text-center active:bg-surface-alt"
      :aria-label="t('dayNavigator.pick')"
      @click="emit('open')"
    >
      <p class="text-base font-semibold text-fg">
        {{ label }} <span class="text-xs text-fg-muted">▾</span>
      </p>
      <p class="text-xs text-fg-secondary">{{ date }}</p>
    </button>
    <div v-else class="text-center">
      <p class="text-base font-semibold text-fg">{{ label }}</p>
      <p class="text-xs text-fg-secondary">{{ date }}</p>
    </div>

    <button
      type="button"
      class="flex h-10 w-10 items-center justify-center rounded-full text-2xl text-fg-secondary disabled:opacity-30"
      :disabled="isToday"
      :aria-label="t('stats.nextDay')"
      @click="shift(1)"
    >
      ›
    </button>
  </div>
</template>
