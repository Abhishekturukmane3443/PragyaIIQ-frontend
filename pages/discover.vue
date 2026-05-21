<template>
  <div class="p-8">
    <div class="max-w-5xl mx-auto">

      <!-- Filters -->
      <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 mb-8 shadow-sm">
        <div class="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <input v-model="filters.questionRef" type="text" placeholder="Question ID (Q-...)"
            class="input-field">
          <input v-model="filters.text" type="text" placeholder="Search title..."
            class="input-field">
          <select v-model="filters.categoryId" class="input-field">
            <option value="">All Categories</option>
            <option v-for="cat in categories" :key="cat.category_id" :value="cat.category_id">{{ cat.name }}</option>
          </select>
          <select v-model="filters.sort" class="input-field">
            <option value="modified">Last Modified</option>
            <option value="created">Created</option>
            <option value="name">Name A-Z</option>
          </select>
        </div>
      </div>

      <!-- My Questions -->
      <div class="flex items-center justify-between mb-5">
        <h2 class="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
          My Questions ({{ myQuestions.length }})
        </h2>
        <NuxtLink to="/create" class="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-brand-600 to-violet-600 text-white text-xs font-bold hover:from-brand-700 hover:to-violet-700 shadow-lg shadow-brand-600/20 hover:-translate-y-0.5 transition-all">
          + New Question
        </NuxtLink>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="flex items-center justify-center py-20">
        <Loader2 class="w-6 h-6 text-brand-500 animate-spin" />
      </div>

      <!-- Empty -->
      <div v-else-if="myQuestions.length === 0 && sharedQuestions.length === 0" class="text-center py-20">
        <Search class="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
        <p class="text-slate-500 dark:text-slate-400">No questions yet. Create your first one!</p>
      </div>

      <template v-else>
        <!-- Question Cards -->
        <div class="space-y-4 mb-10">
          <div v-for="q in myQuestions" :key="q.question_id"
            class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 overflow-hidden hover:shadow-lg hover:border-brand-200 dark:hover:border-brand-800 transition-all"
            :class="{ 'border-2 border-brand-300 dark:border-brand-700 shadow-xl': expandedId === q.question_id }">

            <!-- Header -->
            <div class="p-6 cursor-pointer" @click="toggleExpand(q.question_id)">
              <div class="flex items-center justify-between">
                <div>
                  <div class="flex items-center gap-2 mb-2 flex-wrap">
                    <span class="text-[10px] font-mono font-bold px-2.5 py-1 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900">{{ q.question_ref }}</span>
                    <span :class="statusClass(q.status)" class="text-[10px] font-bold px-2.5 py-1 rounded-full">{{ q.status }}</span>
                    <span v-if="q.is_period_required" class="text-[10px] px-2.5 py-1 rounded-full bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300 font-medium">Period Required</span>
                    <span v-if="q.is_shared" class="text-[10px] px-2.5 py-1 rounded-full bg-sky-100 dark:bg-sky-900/40 text-sky-700 dark:text-sky-300 font-medium">Shared</span>
                  </div>
                  <h3 class="text-base font-bold text-slate-900 dark:text-white">{{ q.title }}</h3>
                  <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">{{ q.category_name }} &bull; v{{ q.version }}</p>
                </div>
                <div class="flex items-center gap-2" @click.stop>
                  <button @click="executeQuestion(q)" class="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-brand-600 to-violet-600 text-white text-xs font-bold shadow-md hover:-translate-y-0.5 transition-all">Run</button>
                  <NuxtLink :to="`/create?id=${q.question_id}`" class="px-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs font-medium hover:border-brand-300 transition-all">Edit</NuxtLink>
                </div>
              </div>
            </div>

            <!-- Expanded: Period + Result -->
            <template v-if="expandedId === q.question_id">
              <!-- Period Selector (if required) -->
              <div v-if="q.is_period_required" class="px-6 py-5 bg-gradient-to-r from-violet-50 to-brand-50 dark:from-violet-950/30 dark:to-brand-950/30 border-t border-violet-100 dark:border-violet-900/30">
                <p class="text-xs font-bold text-violet-700 dark:text-violet-300 mb-3 uppercase tracking-wider">Select Period</p>
                <div class="flex items-center gap-2 flex-wrap">
                  <button v-for="pt in periodTypes" :key="pt.value" @click="selectedPeriodType = pt.value"
                    :class="selectedPeriodType === pt.value ? 'border-2 border-brand-500 bg-brand-50 dark:bg-brand-900/30 font-bold text-brand-700 dark:text-brand-300' : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300'"
                    class="px-4 py-2.5 rounded-xl text-xs transition-all">{{ pt.label }}</button>
                  <div class="flex items-center gap-2 ml-4">
                    <input v-model="periodStart" type="date" class="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-700 dark:text-slate-200">
                    <span class="text-xs text-slate-400">to</span>
                    <input v-model="periodEnd" type="date" class="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-700 dark:text-slate-200">
                  </div>
                  <button @click="doExecute(q)" :disabled="executing" class="ml-auto px-6 py-3 rounded-2xl bg-gradient-to-r from-brand-600 to-violet-600 text-white text-xs font-bold shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-50">
                    <Loader2 v-if="executing" class="w-4 h-4 animate-spin inline mr-1" />Execute
                  </button>
                </div>
              </div>

              <!-- Execution Result -->
              <div v-if="executionResult" class="border-t border-slate-100 dark:border-slate-800">
                <div class="px-6 py-3 bg-emerald-50 dark:bg-emerald-900/10 border-b border-emerald-100 dark:border-emerald-900/30 flex items-center gap-3">
                  <div class="w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center"><Check class="w-4 h-4 text-white" /></div>
                  <span class="text-xs font-bold text-emerald-800 dark:text-emerald-300">Success</span>
                  <span class="text-[11px] text-emerald-600 dark:text-emerald-400">{{ executionResult.duration_ms }}ms &bull; ${{ (executionResult.cost || 0).toFixed(4) }}</span>
                </div>
                <div class="px-6 py-5 text-sm text-slate-700 dark:text-slate-300 prose prose-sm dark:prose-invert max-w-none" v-html="renderedResult"></div>
                <div class="px-6 py-5 bg-slate-50 dark:bg-slate-800/30 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3">
                  <button @click="saveSnapshot" :disabled="savingSnapshot" class="px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md transition-all disabled:opacity-50">
                    <Loader2 v-if="savingSnapshot" class="w-3 h-3 animate-spin inline mr-1" />Save Snapshot
                  </button>
                  <button @click="executionResult = null" class="px-5 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium">Dismiss</button>
                </div>
              </div>
            </template>
          </div>
        </div>

        <!-- Shared Questions -->
        <div v-if="sharedQuestions.length > 0">
          <h2 class="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-5">Shared with me ({{ sharedQuestions.length }})</h2>
          <div class="space-y-4">
            <div v-for="q in sharedQuestions" :key="q.question_id"
              class="bg-white dark:bg-slate-900 rounded-3xl border border-emerald-200/80 dark:border-emerald-900/50 p-6 hover:shadow-lg transition-all">
              <div class="flex items-center justify-between">
                <div>
                  <div class="flex items-center gap-2 mb-2">
                    <span class="text-[10px] font-mono font-bold px-2.5 py-1 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900">{{ q.question_ref }}</span>
                    <span :class="statusClass(q.status)" class="text-[10px] font-bold px-2.5 py-1 rounded-full">{{ q.status }}</span>
                    <span class="text-[10px] px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 font-medium border border-emerald-200 dark:border-emerald-800">by {{ q.owner_email }}</span>
                  </div>
                  <h3 class="text-sm font-bold text-slate-900 dark:text-white">{{ q.title }}</h3>
                  <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">{{ q.category_name }}</p>
                </div>
                <button @click="executeQuestion(q)" class="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-brand-600 to-violet-600 text-white text-xs font-bold shadow-md hover:-translate-y-0.5 transition-all">Run</button>
              </div>
            </div>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup>
import { Search, Loader2, Check } from 'lucide-vue-next'
import MarkdownIt from 'markdown-it'

definePageMeta({ layout: 'default' })

const pageTitle = useState('pageTitle')
const pageSubtitle = useState('pageSubtitle')
pageTitle.value = 'Discover + Execute'
pageSubtitle.value = 'Browse, run, and save results'

const md = new MarkdownIt()
const toast = useToast()
const { formatDate } = useDate()

const loading = ref(true)
const executing = ref(false)
const savingSnapshot = ref(false)
const myQuestions = ref([])
const sharedQuestions = ref([])
const categories = ref([])
const expandedId = ref(null)
const executionResult = ref(null)
const currentExecutionId = ref(null)

const filters = reactive({ questionRef: '', text: '', categoryId: '', sort: 'modified' })
const selectedPeriodType = ref('this_week')
const periodStart = ref('')
const periodEnd = ref('')

const periodTypes = [
  { value: 'today', label: 'Today' },
  { value: 'this_week', label: 'This Week' },
  { value: 'this_month', label: 'This Month' },
  { value: 'this_quarter', label: 'This Quarter' },
  { value: 'custom', label: 'Custom' },
]

const renderedResult = computed(() => {
  if (!executionResult.value?.result_data) return ''
  return md.render(executionResult.value.result_data)
})

const statusClass = (status) => {
  const map = {
    draft: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400',
    saved: 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300',
    executed: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300',
    result_saved: 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300',
    archived: 'bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300',
  }
  return map[status] || map.saved
}

const fetchQuestions = async () => {
  loading.value = true
  const params = new URLSearchParams()
  if (filters.categoryId) params.append('category_id', filters.categoryId)
  if (filters.text) params.append('text', filters.text)
  if (filters.questionRef) params.append('question_ref', filters.questionRef)
  if (filters.sort) params.append('sort', filters.sort)

  const { data } = await useApi(`/api/questions?${params.toString()}`)
  if (data) {
    myQuestions.value = data.my_questions || []
    sharedQuestions.value = data.shared_questions || []
  }
  loading.value = false
}

const fetchCategories = async () => {
  const { data } = await useApi('/api/categories')
  if (data) categories.value = data.categories || []
}

const toggleExpand = (id) => {
  expandedId.value = expandedId.value === id ? null : id
  executionResult.value = null
}

const executeQuestion = (q) => {
  expandedId.value = q.question_id
  executionResult.value = null
  if (!q.is_period_required) {
    doExecute(q)
  }
}

const doExecute = async (q) => {
  executing.value = true
  const body = {}
  if (q.is_period_required) {
    body.period_type = selectedPeriodType.value
    body.period_start = periodStart.value
    body.period_end = periodEnd.value
  }
  const { data, error } = await useApi(`/api/questions/${q.question_id}/execute`, { method: 'POST', body })
  if (data) {
    executionResult.value = data
    currentExecutionId.value = data.execution_id
  }
  executing.value = false
}

const saveSnapshot = async () => {
  if (!currentExecutionId.value) return
  savingSnapshot.value = true
  const { data } = await useApi(`/api/executions/${currentExecutionId.value}/save-snapshot`, {
    method: 'POST',
    body: { snapshot_label: '', is_pinned: false },
  })
  savingSnapshot.value = false
  if (data?.success) {
    toast.success('Snapshot saved successfully!')
    fetchQuestions()
  }
}

// Watch filters
let debounce = null
watch(filters, () => {
  if (debounce) clearTimeout(debounce)
  debounce = setTimeout(fetchQuestions, 400)
}, { deep: true })

onMounted(() => {
  fetchQuestions()
  fetchCategories()
})
</script>

<style scoped>
.input-field {
  @apply px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400 transition-all;
}
</style>
