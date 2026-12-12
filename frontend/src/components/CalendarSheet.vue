<script setup lang="ts">
import TodayCalendar from './TodayCalendar.vue'
import type { LocalSet } from '../db'
import type { ExerciseUnit } from '../units'
import { todayKey } from '../dayLabel'

// Calendrier en fenêtre du bas, pour choisir le jour d'une saisie ou
// d'une séance (pas dans le futur). Par-dessus une autre fenêtre.
defineProps<{
  sets: LocalSet[]
  selectedDate: string
  // null : total de tous les exercices
  selectedExercise: string | null
  unit?: ExerciseUnit
}>()

const emit = defineEmits<{
  close: []
  pick: [date: string]
}>()

const pick = (date: string) => {
  const today = todayKey()
  emit('pick', date > today ? today : date)
}
</script>

<template>
  <Teleport to="body">
    <div
      class="fixed inset-0 z-[60] flex items-end justify-center bg-overlay backdrop-blur-xs sm:items-center sm:p-4"
      @click.self="emit('close')"
    >
      <div class="w-full max-w-md rounded-t-[32px] bg-card px-3 pt-4 pb-6 shadow-2xl sm:rounded-xl">
        <TodayCalendar
          :sets="sets"
          :selected-date="selectedDate"
          :selected-exercise="selectedExercise"
          :unit="unit"
          :months-after="0"
          @pick="pick"
        />
      </div>
    </div>
  </Teleport>
</template>
