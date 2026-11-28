<script setup>
import { ref, computed, watch } from 'vue'
import { useExamState } from '../composables/useExamState'

const props = defineProps({
  question: {
    type: Object,
    required: true,
    // { id, question, options, answer, activeAnswer, isCorrected }
  },
  number: {
    type: Number,
    required: true,
  },
  total: {
    type: Number,
    required: true,
  },
})

const { answerMode, reasonMode, drillSession, setCorrection, resetCorrection } = useExamState()

// ── local state ───────────────────────────────────────────────────────────────

const selectedIndex = ref(null)   // user's pick in drill mode
const isEditing = ref(false)      // edit-answer-key mode active
const editSelection = ref(null)   // tentative new correct answer while editing
const reasonOverride = ref(null)  // per-card reason toggle: null = follow global setting

// Reset drill answer when the question changes (pagination) or when the
// global drillSession bumps (user pressed "Reset all answers")
watch(
  [() => props.question.id, drillSession],
  () => {
    selectedIndex.value = null
    isEditing.value = false
    editSelection.value = null
    reasonOverride.value = null
  }
)

// Changing the global Reason setting clears per-card overrides
watch(reasonMode, () => { reasonOverride.value = null })

// The answer is revealed (show mode, or hide mode after the user picked an option)
const answerRevealed = computed(() => answerMode.value === 'show' || selectedIndex.value !== null)

// Reason is expanded: the card's own toggle wins, otherwise the global setting
const reasonOpen = computed(() => reasonOverride.value ?? reasonMode.value === 'show')

// Optional per-option reasons (semester 5): one string per option, same order as `options`
const hasOptionReasons = computed(() =>
  Array.isArray(props.question.optionReasons) &&
  props.question.optionReasons.length === props.question.options.length
)

// Resolve the optional question image against the app base URL (images live under public/data/)
const imageUrl = computed(() =>
  props.question.image ? `${import.meta.env.BASE_URL}data/${props.question.image}` : ''
)

function toggleReason() { reasonOverride.value = !reasonOpen.value }

// ── option styling ────────────────────────────────────────────────────────────

function optionClass(index) {
  const base =
    'w-full text-left px-4 py-3 min-h-[48px] rounded-xl border text-sm font-medium ' +
    'transition-colors duration-150 focus:outline-none flex items-center gap-2 '

  // ── EDIT MODE ──
  if (isEditing.value) {
    if (index === editSelection.value)
      return base + 'bg-indigo-600 text-white border-indigo-600 ring-2 ring-indigo-300'
    if (index === props.question.activeAnswer && editSelection.value !== index)
      return base + 'border-blue-300 text-blue-700 bg-blue-50'
    return base + 'border-gray-300 text-gray-700 active:bg-gray-100 cursor-pointer'
  }

  // ── SHOW MODE ──
  if (answerMode.value === 'show') {
    if (index === props.question.activeAnswer)
      return base + 'bg-green-100 border-green-500 text-green-800'
    return base + 'border-gray-200 text-gray-500'
  }

  // ── HIDE MODE — before click ──
  if (selectedIndex.value === null)
    return base + 'border-gray-300 text-gray-700 active:bg-gray-100 cursor-pointer'

  // ── HIDE MODE — after click ──
  if (index === props.question.activeAnswer)
    return base + 'bg-green-100 border-green-500 text-green-800'
  if (index === selectedIndex.value)
    return base + 'bg-red-100 border-red-500 text-red-800'
  return base + 'border-gray-200 text-gray-300 cursor-default'
}

function optionIcon(index) {
  if (isEditing.value) {
    if (index === editSelection.value) return '✓'
    return null
  }
  if (answerMode.value === 'show' && index === props.question.activeAnswer) return '✓'
  if (selectedIndex.value !== null) {
    if (index === props.question.activeAnswer) return '✓'
    if (index === selectedIndex.value) return '✗'
  }
  return null
}

// ── drill actions ─────────────────────────────────────────────────────────────

function selectOption(index) {
  if (answerMode.value === 'show') return
  if (selectedIndex.value !== null) return
  selectedIndex.value = index
}

// ── edit-answer-key actions ───────────────────────────────────────────────────

function enterEditMode() {
  isEditing.value = true
  editSelection.value = props.question.activeAnswer
  selectedIndex.value = null
}

function cancelEdit() {
  isEditing.value = false
  editSelection.value = null
}

function saveEdit() {
  if (editSelection.value === null) return
  setCorrection(props.question.id, editSelection.value)
  isEditing.value = false
  editSelection.value = null
}

function handleResetOne() {
  resetCorrection(props.question.id)
  isEditing.value = false
  editSelection.value = null
  selectedIndex.value = null
}

const LABELS = ['A', 'B', 'C', 'D']
</script>

<template>
  <div
    class="bg-white rounded-2xl shadow-sm border flex flex-col gap-0 overflow-hidden"
    :class="isEditing ? 'border-indigo-300 ring-2 ring-indigo-100' : 'border-gray-200'"
  >
    <!-- ── Edit-mode banner ────────────────────────────────────────────── -->
    <div
      v-if="isEditing"
      class="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2.5 text-sm font-medium"
    >
      <span>✎</span>
      <span>Select the correct answer below, then tap Save</span>
    </div>

    <!-- ── Corrected badge banner ──────────────────────────────────────── -->
    <div
      v-else-if="question.isCorrected && !isEditing"
      class="flex items-center justify-between gap-2 bg-amber-50 border-b border-amber-200 px-4 py-2"
    >
      <span class="text-xs font-medium text-amber-700 flex items-center gap-1.5">
        <span>⚠</span> Answer key has been corrected
      </span>
      <button
        class="text-xs font-semibold text-amber-700 underline underline-offset-2 active:opacity-60"
        @click="handleResetOne"
      >
        Reset to original
      </button>
    </div>

    <!-- ── Card body ───────────────────────────────────────────────────── -->
    <div class="p-4 sm:p-6 flex flex-col gap-4">

      <!-- Question number + text -->
      <div class="flex items-start gap-3">
        <span class="shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-full
                     bg-indigo-100 text-indigo-700 text-sm font-bold leading-none">
          {{ number }}
        </span>
        <div class="flex-1 min-w-0">
          <p class="text-xs font-medium text-gray-400 mb-0.5">Question {{ number }} of {{ total }}</p>
          <!-- whitespace-pre-wrap keeps line breaks/indentation for code snippets -->
          <p class="text-gray-800 font-semibold text-base leading-snug whitespace-pre-wrap break-words">{{ question.question }}</p>
          <!-- Optional illustration: `image` is a path relative to public/data/ -->
          <img
            v-if="question.image"
            :src="imageUrl"
            :alt="question.imageAlt || 'Gambar soal'"
            loading="lazy"
            class="mt-3 w-full max-w-md rounded-lg border border-gray-200"
          />
        </div>
      </div>

      <!-- Options -->
      <div class="flex flex-col gap-2">
        <button
          v-for="(option, index) in question.options"
          :key="index"
          :class="optionClass(index)"
          :disabled="!isEditing && (answerMode === 'show' || selectedIndex !== null)"
          @click="isEditing ? (editSelection = index) : selectOption(index)"
        >
          <span class="shrink-0 w-6 h-6 rounded-full border flex items-center justify-center text-xs font-bold"
            :class="[
              optionIcon(index) === '✓' ? 'bg-current border-current text-white' : 'border-current opacity-50'
            ]"
          >
            {{ optionIcon(index) || LABELS[index] }}
          </span>
          <span class="whitespace-pre-wrap break-words text-left">{{ option }}</span>
        </button>
      </div>

      <!-- Drill feedback -->
      <p
        v-if="answerMode === 'hide' && selectedIndex !== null && !isEditing"
        class="text-sm font-semibold"
        :class="selectedIndex === question.activeAnswer ? 'text-green-700' : 'text-red-700'"
      >
        {{ selectedIndex === question.activeAnswer
          ? '✓ Benar!'
          : '✗ Salah — lihat jawaban yang disorot.' }}
      </p>

      <!-- Reason (explanation): shown below the answer once it is revealed; can be hidden/shown -->
      <div
        v-if="(question.explanation || hasOptionReasons) && !isEditing && answerRevealed"
        class="flex flex-col gap-2"
      >
        <button
          class="self-start inline-flex items-center gap-1.5 text-xs font-semibold text-green-700
                 border border-green-200 rounded-lg px-3 py-2 min-h-[36px]
                 active:bg-green-50 transition-colors"
          :aria-expanded="reasonOpen"
          @click="toggleReason"
        >
          💡 {{ reasonOpen ? 'Sembunyikan alasan' : 'Lihat alasan' }}
        </button>

        <div
          v-if="reasonOpen"
          class="rounded-xl border border-green-200 bg-green-50 px-4 py-3 flex flex-col gap-1"
        >
          <p class="text-xs font-bold text-green-700">
            Jawaban: {{ LABELS[question.activeAnswer] }}
          </p>
          <p v-if="question.explanation" class="text-sm text-green-900 leading-relaxed">
            {{ question.explanation }}
          </p>

          <!-- Per-option reasons: why the answer is right and why each other option is wrong -->
          <ul v-if="hasOptionReasons" class="mt-2 flex flex-col gap-2 border-t border-green-200 pt-2">
            <li
              v-for="(reason, index) in question.optionReasons"
              :key="index"
              class="flex items-start gap-2 text-sm leading-relaxed"
              :class="index === question.activeAnswer ? 'text-green-900' : 'text-gray-700'"
            >
              <span
                class="shrink-0 mt-0.5 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold"
                :class="index === question.activeAnswer ? 'bg-green-600 text-white' : 'bg-red-100 text-red-700'"
              >
                {{ LABELS[index] }}
              </span>
              <span>
                <strong>{{ index === question.activeAnswer ? 'Benar:' : 'Bukan:' }}</strong>
                {{ reason }}
              </span>
            </li>
          </ul>
          <p v-if="hasOptionReasons && question.isCorrected" class="text-xs italic text-amber-700">
            Catatan: alasan per pilihan ditulis berdasarkan kunci jawaban asli.
          </p>
        </div>
      </div>

      <!-- ── Action bar ──────────────────────────────────────────────── -->
      <div class="flex flex-wrap items-center gap-2 pt-2 border-t border-gray-100">

        <!-- Normal mode -->
        <template v-if="!isEditing">
          <button
            class="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600
                   border border-indigo-200 rounded-lg px-3 py-2 min-h-[36px]
                   active:bg-indigo-50 transition-colors"
            @click="enterEditMode"
          >
            ✎ Edit answer key
          </button>

          <button
            v-if="answerMode === 'hide' && selectedIndex !== null"
            class="ml-auto text-xs text-gray-500 py-2 px-3 rounded-lg border border-gray-200
                   active:bg-gray-100 min-h-[36px]"
            @click="selectedIndex = null"
          >
            Try again
          </button>
        </template>

        <!-- Edit mode -->
        <template v-else>
          <span class="text-xs text-gray-400 italic">
            Currently:
            <strong class="text-gray-600 not-italic">
              {{ LABELS[question.activeAnswer] }}. {{ question.options[question.activeAnswer] }}
            </strong>
          </span>
          <div class="ml-auto flex gap-2">
            <button
              class="text-sm px-4 py-2 min-h-[40px] rounded-xl bg-indigo-600 text-white font-medium
                     disabled:opacity-40 active:bg-indigo-700 transition-colors"
              :disabled="editSelection === null || editSelection === question.activeAnswer"
              @click="saveEdit"
            >
              Save
            </button>
            <button
              class="text-sm px-4 py-2 min-h-[40px] rounded-xl border border-gray-300
                     text-gray-600 active:bg-gray-100 transition-colors"
              @click="cancelEdit"
            >
              Cancel
            </button>
          </div>
        </template>

      </div>
    </div>
  </div>
</template>
