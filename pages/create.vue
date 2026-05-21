<template>
  <div class="p-8">
    <div class="max-w-2xl mx-auto">


      
      <!-- Meta bar (edit mode) -->
      <div v-if="isEditMode" class="flex items-center gap-3 p-5 mb-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <span class="text-[10px] font-mono font-bold px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900">{{ question.question_ref }}</span>
        <div class="flex items-center gap-2">
          <div class="w-2 h-2 rounded-full" :class="question.status === 'saved' ? 'bg-amber-500' : 'bg-emerald-500'"></div>
          <span class="text-xs font-semibold text-slate-700 dark:text-slate-300">{{ question.status }}</span>
        </div>
        <span class="text-xs text-slate-400">v{{ question.version }}</span>
        <button @click="showAuditModal = true" class="ml-auto flex items-center gap-1.5 text-xs text-brand-600 dark:text-brand-400 font-semibold hover:text-brand-700 transition-colors">
          <Clock class="w-4 h-4" /> Audit History
        </button>
      </div>

      <!-- Form -->
      <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
        <div class="p-8 space-y-7">

          <!-- Title -->
          <div>
            <label class="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-3">Title <span class="text-red-500">*</span></label>
            <input v-model="form.title" type="text" placeholder="Clear, descriptive title"
              class="w-full px-5 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400 transition-all">
          </div>

          <!-- Body -->
          <div>
            <label class="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-3">Question Body</label>
            <textarea v-model="form.body_text" rows="4" placeholder="Describe what data you want in natural language..."
              class="w-full px-5 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400 transition-all resize-none leading-relaxed"></textarea>
          </div>

          <!-- Category -->
          <div>
            <label class="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-3">Category <span class="text-red-500">*</span></label>
            <select v-model="form.category_id"
              class="w-full px-5 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400 transition-all">
              <option value="" disabled>Select category</option>
              <option v-for="cat in categories" :key="cat.category_id" :value="cat.category_id">{{ cat.name }}</option>
            </select>
          </div>

          <!-- Toggles -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-gradient-to-br from-violet-50/50 to-transparent dark:from-violet-950/20">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-sm font-semibold text-slate-800 dark:text-slate-200">Requires Period?</p>
                  <p class="text-[11px] text-slate-400 mt-1">Must select date range to run</p>
                </div>
                <label class="relative inline-flex items-center cursor-pointer">
                  <input v-model="form.is_period_required" type="checkbox" class="sr-only peer">
                  <div class="w-12 h-7 bg-slate-200 dark:bg-slate-700 rounded-full peer peer-checked:bg-brand-600 after:content-[''] after:absolute after:top-[3px] after:left-[3px] after:bg-white after:rounded-full after:h-[22px] after:w-[22px] after:transition-all after:shadow-sm peer-checked:after:translate-x-5"></div>
                </label>
              </div>
            </div>
            <div class="p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-gradient-to-br from-emerald-50/50 to-transparent dark:from-emerald-950/20">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-sm font-semibold text-slate-800 dark:text-slate-200">Share with team?</p>
                  <p class="text-[11px] text-slate-400 mt-1">Visible to all users</p>
                </div>
                <label class="relative inline-flex items-center cursor-pointer">
                  <input v-model="form.is_shared" type="checkbox" class="sr-only peer">
                  <div class="w-12 h-7 bg-slate-200 dark:bg-slate-700 rounded-full peer peer-checked:bg-emerald-600 after:content-[''] after:absolute after:top-[3px] after:left-[3px] after:bg-white after:rounded-full after:h-[22px] after:w-[22px] after:transition-all after:shadow-sm peer-checked:after:translate-x-5"></div>
                </label>
              </div>
            </div>
          </div>
        </div>

        <!-- Actions -->
        <div class="px-8 py-6 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3">
          <button @click="handleSave" :disabled="saving" class="flex-1 py-4 rounded-2xl bg-gradient-to-r from-brand-600 to-violet-600 text-white font-bold text-sm shadow-xl shadow-brand-600/20 hover:from-brand-700 hover:to-violet-700 hover:-translate-y-0.5 transition-all disabled:opacity-50">
            <Loader2 v-if="saving" class="w-4 h-4 animate-spin inline mr-1" />
            {{ isEditMode ? 'Update Question' : 'Save Question' }}
          </button>
          <button @click="handleSaveAndRun" :disabled="saving" class="flex-1 py-4 rounded-2xl border-2 border-brand-200 dark:border-brand-800 text-brand-700 dark:text-brand-300 font-bold text-sm hover:bg-brand-50 dark:hover:bg-brand-950/30 transition-all disabled:opacity-50">
            Save &amp; Run
          </button>
          <button v-if="isEditMode" @click="handleArchive" class="py-4 px-6 rounded-2xl border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 text-sm font-semibold hover:bg-red-50 dark:hover:bg-red-950/30 transition-all">
            Archive
          </button>
        </div>
      </div>

      <!-- Error -->
      <div v-if="errorMsg" class="mt-4 p-4 rounded-2xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-sm text-red-700 dark:text-red-300">
        {{ errorMsg }}
      </div>
    </div>

    <!-- Audit History Modal -->
    <Teleport to="body">
      <div v-if="showAuditModal" class="fixed inset-0 z-[100] flex items-center justify-center">
        <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" @click="showAuditModal = false"></div>
        <div class="relative bg-white dark:bg-slate-900 rounded-3xl shadow-2xl w-full max-w-lg mx-4 max-h-[80vh] overflow-hidden border border-slate-200 dark:border-slate-800">
          <div class="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <h3 class="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2"><Clock class="w-5 h-5 text-brand-500" /> Audit History</h3>
            <button @click="showAuditModal = false" class="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 text-lg font-bold">&times;</button>
          </div>
          <div class="p-6 overflow-y-auto max-h-[60vh]">
            <div v-if="auditLoading" class="flex items-center justify-center py-10"><Loader2 class="w-5 h-5 text-brand-500 animate-spin" /></div>
            <div v-else-if="auditEntries.length === 0" class="text-center py-10"><p class="text-sm text-slate-400">No history yet</p></div>
            <div v-else class="space-y-4">
              <div v-for="entry in auditEntries" :key="entry.audit_id" class="p-4 rounded-2xl border border-slate-100 dark:border-slate-700/50 bg-slate-50 dark:bg-slate-800/50">
                <div class="flex items-center gap-2 mb-2 flex-wrap">
                  <span :class="actionBadgeClass(entry.action)" class="text-[10px] font-bold px-2.5 py-1 rounded-full">{{ entry.action }}</span>
                  <span class="text-xs text-slate-600 dark:text-slate-300 font-medium">{{ entry.changed_by_email }}</span>
                  <span class="text-xs text-slate-400 ml-auto">{{ formatDate(entry.changed_at) }}</span>
                  <span class="text-[10px] text-slate-400">v{{ entry.version_number }}</span>
                </div>
                <div v-if="(entry.action === 'edited' || entry.action === 'share_toggled') && (entry.previous_snapshot || entry.new_snapshot)" class="mt-3 grid grid-cols-2 gap-3">
                  <div v-if="entry.previous_snapshot" class="p-3 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-800/50">
                    <p class="text-[10px] font-bold text-red-600 dark:text-red-400 uppercase mb-1">Before</p>
                    <div v-for="(val, key) in entry.previous_snapshot" :key="key" class="text-xs text-slate-600 dark:text-slate-300"><span class="text-slate-400">{{ key }}:</span> {{ val }}</div>
                  </div>
                  <div v-if="entry.new_snapshot" class="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-800/50">
                    <p class="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase mb-1">After</p>
                    <div v-for="(val, key) in entry.new_snapshot" :key="key" class="text-xs text-slate-600 dark:text-slate-300"><span class="text-slate-400">{{ key }}:</span> {{ val }}</div>
                  </div>
                </div>
                <p v-if="entry.action === 'executed' && entry.new_snapshot" class="text-xs text-slate-500 dark:text-slate-400 mt-1">Period: {{ entry.new_snapshot.period_type }} ({{ entry.new_snapshot.period_start }} to {{ entry.new_snapshot.period_end }})</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { Clock, Loader2 } from 'lucide-vue-next'

definePageMeta({ layout: 'default' })

const { formatDate } = useDate()
const toast = useToast()
const pageTitle = useState('pageTitle')
const pageSubtitle = useState('pageSubtitle')
pageTitle.value = 'Create / Edit'
pageSubtitle.value = 'Author and manage questions'

const route = useRoute()
const categories = ref([])
const saving = ref(false)
const errorMsg = ref('')
const question = ref({})

// Audit modal
const showAuditModal = ref(false)
const auditLoading = ref(false)
const auditEntries = ref([])

const isEditMode = computed(() => !!route.query.id)

const form = reactive({
  title: '',
  body_text: '',
  category_id: '',
  is_period_required: false,
  is_shared: false,
})

const actionBadgeClass = (action) => {
  const map = {
    created: 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300',
    edited: 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300',
    executed: 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300',
    result_saved: 'bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300',
    share_toggled: 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300',
    archived: 'bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300',
  }
  return map[action] || map.created
}

watch(showAuditModal, async (val) => {
  if (val && route.query.id) {
    auditLoading.value = true
    const { data } = await useApi(`/api/questions/${route.query.id}/audit`)
    auditEntries.value = data?.audit || []
    auditLoading.value = false
  }
})

const fetchCategories = async () => {
  const { data } = await useApi('/api/categories')
  if (data) categories.value = data.categories || []
}

const fetchQuestion = async () => {
  if (!route.query.id) return
  const { data } = await useApi(`/api/questions/${route.query.id}`)
  if (data) {
    question.value = data
    form.title = data.title || ''
    form.body_text = data.body_text || ''
    form.category_id = data.category_id || ''
    form.is_period_required = !!data.is_period_required
    form.is_shared = !!data.is_shared
  }
}

const handleSave = async () => {
  if (!form.title.trim()) { errorMsg.value = 'Title is required'; return }
  if (!form.category_id) { errorMsg.value = 'Category is required'; return }
  errorMsg.value = ''
  saving.value = true

  if (isEditMode.value) {
    const { data, error } = await useApi(`/api/questions/${route.query.id}`, { method: 'PATCH', body: form })
    if (error) errorMsg.value = error
    else { toast.success('Question updated!'); navigateTo('/discover') }
  } else {
    const { data, error } = await useApi('/api/questions', { method: 'POST', body: form })
    if (error) errorMsg.value = error
    else { toast.success('Question created!'); navigateTo('/discover') }
  }
  saving.value = false
}

const handleSaveAndRun = async () => {
  await handleSave()
}

const handleArchive = async () => {
  if (!confirm('Archive this question? It will be hidden from all users.')) return
  const { error } = await useApi(`/api/questions/${route.query.id}/archive`, { method: 'PATCH' })
  if (!error) { toast.success('Question archived'); navigateTo('/discover') }
}

onMounted(() => {
  fetchCategories()
  fetchQuestion()
})
</script>
