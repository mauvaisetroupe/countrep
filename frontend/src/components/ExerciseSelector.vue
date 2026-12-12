<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import type { ApiExercise } from '../api/exercises'
import { CATALOG, catalogExercise } from '../catalog'
import { MAX_EXERCISES, useUserExercises } from '../composables/useUserExercises'
import type { LocalSet } from '../db'
import { useI18n } from 'vue-i18n'
import { exerciseName } from '../i18n'

const props = withDefaults(
  defineProps<{
    modelValue?: string | null
    required?: boolean
    // 'sets' : les exercices déjà saisis, d'après les sets de l'écran
    // (passés en prop, pour suivre leur chargement et leur synchro)
    source?: 'user' | 'sets'
    sets?: LocalSet[]
    // Filtre discret (Journal, Stats) : une puce qui ouvre la liste,
    // au lieu des boutons de l'écran Saisie
    compact?: boolean
    // Écran Saisie : « Autre exercice… » pour choisir dans tout le
    // catalogue un exercice hors de la sélection (ponctuel)
    other?: boolean
  }>(),
  {
    modelValue: null,
    required: true,
    source: 'user',
    sets: () => [],
    compact: false,
    other: false
  }
)

const emit = defineEmits<{
  'update:modelValue': [id: string | null]
}>()

const { t } = useI18n()

const exercises = ref<ApiExercise[]>([])
const catalog = ref<ApiExercise[]>(CATALOG)
const loading = ref(false)
const { exerciseIds, userExercises, load: loadUserExercises, save: saveUserExercises } = useUserExercises()

// Exercices déjà saisis, du plus pratiqué au moins pratiqué
const exercisesFromSets = () => {
  const setReps = new Map<string, number>()

  props.sets
    .filter(set => !set.deletedAt)
    .forEach(set => {
      setReps.set(
        set.exercise,
        (setReps.get(set.exercise) ?? 0) + set.reps
      )
    })

  return catalog.value
    .filter(exercise => setReps.has(exercise.id))
    .sort(
      (a, b) =>
        (setReps.get(b.id) ?? 0) -
        (setReps.get(a.id) ?? 0)
    )
}

const selectedExercise = computed({
  get: () => props.modelValue,
  set: (id: string | null) => {
    emit('update:modelValue', id)
  }
})

// Exercice choisi par « Autre exercice… » : hors de la liste, affiché
// en plus tant qu'il est sélectionné
const otherExercise = computed(() => {
  if (!props.other || !selectedExercise.value) return undefined
  if (exercises.value.some(exercise => exercise.id === selectedExercise.value)) return undefined
  return catalogExercise(selectedExercise.value)
})

// Pour une sélection obligatoire, on sélectionne le premier exercice
// si la sélection actuelle n'existe plus
const ensureValidSelection = () => {
  if (!props.required || otherExercise.value) return

  const currentExists = exercises.value.some(
    exercise => exercise.id === selectedExercise.value
  )

  if (!currentExists && exercises.value.length > 0) {
    selectedExercise.value = exercises.value[0]!.id
  }
}

// Tout est local (ADR 0014) : sélection de l'utilisateur ou catalogue
const loadExercises = async () => {
  loading.value = true

  try {
    if (props.source === 'user') {
      await loadUserExercises()
      exercises.value = userExercises.value
    } else {
      exercises.value = exercisesFromSets()
    }
    ensureValidSelection()
  } finally {
    loading.value = false
  }
}

// La sélection change (réglages, synchro) : les boutons suivent
watch(userExercises, list => {
  if (props.source === 'user') {
    exercises.value = list
    ensureValidSelection()
  }
})

const handleSelect = (id: string) => {
  if (!props.required && selectedExercise.value === id) {
    selectedExercise.value = null
  } else {
    selectedExercise.value = id
  }
}

// Mode normal (écran Saisie) : tous les exercices de l'utilisateur sont
// affichés (10 au plus) ; la fenêtre de liste ne sert qu'au mode compact
const showAll = ref(false)

const currentExercise = computed(() => {
  if (!selectedExercise.value) {
    return null
  }

  return exercises.value.find(
    exercise => exercise.id === selectedExercise.value
  ) ?? otherExercise.value
})

// ============================================================
// AUTRE EXERCICE : recherche dans tout le catalogue
// ============================================================

const showOther = ref(false)
const search = ref('')

// Sans accents ni majuscules : « developpe » trouve « Développé »
const normalize = (text: string) =>
  text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

const otherCandidates = computed(() => {
  const query = normalize(search.value.trim())

  return catalog.value
    .filter(exercise => !exerciseIds.value.includes(exercise.id))
    .filter(exercise =>
      !query ||
      [exercise.id, exercise.nameFr, exercise.nameEn].some(text => text && normalize(text).includes(query))
    )
    .sort((a, b) => exerciseName(a).localeCompare(exerciseName(b)))
})

const openOther = () => {
  search.value = ''
  showOther.value = true
}

const pickOther = (id: string) => {
  selectedExercise.value = id
  showOther.value = false
}

const canAddOther = computed(() =>
  !!otherExercise.value && exerciseIds.value.length < MAX_EXERCISES
)

const addOtherToMine = async () => {
  if (!otherExercise.value) return
  await saveUserExercises([...exerciseIds.value, otherExercise.value.id])
}

onMounted(() => {
  loadExercises()
})

// Les sets arrivent après l'affichage (IndexedDB, puis synchro)
watch(() => props.sets, () => {
  if (props.source === 'sets') {
    exercises.value = exercisesFromSets()
  }
})
</script>

<template>
  <!-- Filtre compact : une puce, la liste s'ouvre en dessous -->
  <div v-if="compact" class="flex min-w-0 items-center justify-end gap-1">
    <button
      v-if="!loading"
      type="button"
      class="inline-flex min-w-0 max-w-full items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors"
      :class="currentExercise ? 'bg-primary-soft text-primary' : 'bg-surface-alt text-fg-secondary'"
      @click="showAll = true"
    >
      <span class="truncate">{{ currentExercise ? exerciseName(currentExercise) : t('selector.all') }}</span>
      <span class="text-xs">▾</span>
    </button>
    <button
      v-if="currentExercise && !required"
      type="button"
      class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-fg-muted"
      :aria-label="t('selector.all')"
      @click="selectedExercise = null"
    >
      ✕
    </button>
  </div>

  <template v-else>
    <div
      v-if="!loading"
      class="px-5 flex flex-wrap gap-2 pb-2"
    >
      <button
        v-for="ex in exercises"
        :key="ex.id"
        type="button"
        @click="handleSelect(ex.id)"
        :class="[
          'flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-base font-medium transition-all',
          selectedExercise === ex.id
            ? 'bg-primary text-on-primary'
            : 'bg-surface-alt text-fg-secondary'
        ]"
      >
        <span>{{ ex.id }}</span>
      </button>

      <span
        v-if="otherExercise"
        class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-base font-medium bg-primary text-on-primary"
      >
        {{ otherExercise.id }}
      </span>

      <button
        v-if="other"
        type="button"
        class="px-3 py-1.5 rounded-xl text-base font-medium border border-dashed border-line-strong text-fg-secondary"
        @click="openOther"
      >
        {{ t('selector.other') }}
      </button>
    </div>

    <p
      v-if="currentExercise"
      class="px-5 text-base font-medium text-primary mt-0.5"
    >
      {{ exerciseName(currentExercise) }}
      <button
        v-if="canAddOther"
        type="button"
        class="ml-2 text-sm font-medium text-fg-secondary underline"
        @click="addOtherToMine"
      >
        {{ t('selector.addToMine') }}
      </button>
    </p>

    <p
      v-else-if="!loading && !props.required"
      class="px-5 text-sm font-medium text-fg-muted mt-0.5"
    >
      {{ t('selector.all') }}
    </p>
  </template>

  <!-- Autre exercice : tout le catalogue, avec recherche -->
  <Teleport to="body">
    <div
      v-if="showOther"
      class="fixed inset-0 z-50 flex items-end justify-center bg-overlay backdrop-blur-xs sm:items-center sm:p-4"
      @click.self="showOther = false"
    >
      <div class="w-full max-w-md h-[80dvh] flex flex-col rounded-t-[32px] bg-card p-6 shadow-2xl sm:rounded-xl">
        <div class="flex items-center justify-between gap-3">
          <h3 class="text-lg font-bold text-fg">
            {{ t('selector.other') }}
          </h3>
          <button
            type="button"
            class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-alt text-fg-secondary"
            :aria-label="t('common.close')"
            @click="showOther = false"
          >
            ✕
          </button>
        </div>

        <input
          v-model="search"
          type="search"
          :placeholder="t('selector.search')"
          class="mt-4 w-full rounded-xl bg-surface-alt px-4 py-3 text-base text-fg outline-none focus:ring-2 focus:ring-primary placeholder:text-fg-muted"
        />

        <div class="mt-3 -mx-2 flex-1 overflow-y-auto">
          <button
            v-for="ex in otherCandidates"
            :key="ex.id"
            type="button"
            class="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-3 text-left text-[15px]"
            :class="selectedExercise === ex.id ? 'bg-primary-soft font-semibold text-primary' : 'text-fg'"
            @click="pickOther(ex.id)"
          >
            <span class="min-w-0 truncate">{{ exerciseName(ex) }}</span>
            <span class="shrink-0 text-xs text-fg-muted">{{ ex.id }}</span>
          </button>

          <p
            v-if="otherCandidates.length === 0"
            class="px-3 py-6 text-center text-sm text-fg-muted"
          >
            {{ t('selector.noResult') }}
          </p>
        </div>
      </div>
    </div>
  </Teleport>

  <!-- Tous les exercices -->
  <Teleport to="body">
    <div
      v-if="showAll"
      class="fixed inset-0 z-50 flex items-end justify-center bg-overlay backdrop-blur-xs sm:items-center sm:p-4"
      @click.self="showAll = false"
    >
      <div class="w-full max-w-md max-h-[80dvh] flex flex-col rounded-t-[32px] bg-card p-6 shadow-2xl sm:rounded-xl">
        <div class="flex items-center justify-between gap-3">
          <h3 class="text-lg font-bold text-fg">
            {{ t('selector.title') }}
          </h3>
          <button
            type="button"
            class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-alt text-fg-secondary"
            :aria-label="t('common.close')"
            @click="showAll = false"
          >
            ✕
          </button>
        </div>

        <!-- Liste des noms, « tous les exercices » en tête -->
        <div class="mt-4 -mx-2 overflow-y-auto">
          <button
            v-if="!required"
            type="button"
            class="flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-[15px]"
            :class="selectedExercise === null ? 'bg-primary-soft font-semibold text-primary' : 'text-fg'"
            @click="selectedExercise = null; showAll = false"
          >
            {{ t('selector.all') }}
            <span v-if="selectedExercise === null">✓</span>
          </button>
          <button
            v-for="ex in exercises"
            :key="ex.id"
            type="button"
            class="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-3 text-left text-[15px]"
            :class="selectedExercise === ex.id ? 'bg-primary-soft font-semibold text-primary' : 'text-fg'"
            @click="selectedExercise = ex.id; showAll = false"
          >
            <span class="min-w-0 truncate">{{ exerciseName(ex) }}</span>
            <span v-if="selectedExercise === ex.id">✓</span>
          </button>
        </div>

      </div>
    </div>
  </Teleport>
</template>
