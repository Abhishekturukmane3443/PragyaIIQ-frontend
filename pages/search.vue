<template>
<div class="p-8">
<div class="max-w-5xl mx-auto">
<div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 mb-8 shadow-sm">
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
<div><label class="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Question ID</label><input v-model="filters.questionRef" type="text" placeholder="Q-202605-..." class="input-field"></div>
<div><label class="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Category</label><select v-model="filters.categoryId" class="input-field"><option value="">All</option><option v-for="cat in categories" :key="cat.category_id" :value="cat.category_id">{{ cat.name }}</option></select></div>
<div><label class="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Period From</label><input v-model="filters.periodStart" type="date" class="input-field"></div>
<div><label class="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Period To</label><input v-model="filters.periodEnd" type="date" class="input-field"></div>
<div><label class="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Keyword</label><input v-model="filters.text" type="text" placeholder="Search..." class="input-field"></div>
</div>
<div class="flex items-center justify-between mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
<span class="text-xs font-semibold text-brand-600 dark:text-brand-400">{{ activeFilterCount }} filter{{ activeFilterCount !== 1 ? 's' : '' }} active</span>
<button @click="clearFilters" class="text-xs font-semibold text-red-500 hover:text-red-700 dark:hover:text-red-400 transition-colors">Clear all</button>
</div>
</div>

<div v-if="loading" class="flex items-center justify-center py-20"><Loader2 class="w-6 h-6 text-brand-500 animate-spin" /></div>

<template v-else>
<p class="text-sm font-semibold text-slate-600 dark:text-slate-400 mb-5">{{ snapshots.length }} snapshot{{ snapshots.length !== 1 ? 's' : '' }} found</p>
<div v-if="snapshots.length === 0" class="text-center py-20"><BarChart3 class="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-4" /><p class="text-slate-500 dark:text-slate-400">No saved snapshots match your filters</p></div>
<div v-else class="space-y-5">
<div v-for="s in snapshots" :key="s.snapshot_id" class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 hover:shadow-xl hover:border-brand-200 dark:hover:border-brand-800 transition-all group" :class="{ 'border-emerald-200 dark:border-emerald-900/50': !s.is_mine }">
<div class="flex items-start justify-between gap-6">
<div class="flex-1 min-w-0">
<div class="flex items-center gap-2 mb-3 flex-wrap">
<span class="text-[10px] font-mono font-bold px-2.5 py-1 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900">{{ s.question_ref }}</span>
<span class="text-[10px] px-2.5 py-1 rounded-full bg-brand-100 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 font-semibold">{{ s.category_name }}</span>
<span v-if="s.period_start_snapshot" class="text-[10px] px-2.5 py-1 rounded-full bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300 font-medium">{{ formatDateOnly(s.period_start_snapshot) }} - {{ formatDateOnly(s.period_end_snapshot) }}</span>
<span v-if="s.is_pinned" class="text-[10px] px-2.5 py-1 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 font-bold">Pinned</span>
<span v-if="!s.is_mine" class="text-[10px] px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 font-bold border border-emerald-200 dark:border-emerald-800">Shared</span>
</div>
<h3 class="text-base font-bold text-slate-900 dark:text-white mb-1">{{ s.question_title }}</h3>
<p v-if="s.snapshot_label" class="text-xs text-slate-500 dark:text-slate-400 mb-3">Label: <span class="font-semibold text-slate-700 dark:text-slate-200">"{{ s.snapshot_label }}"</span></p>
<div class="flex items-center gap-5 mt-3">
<span class="text-[11px] text-slate-400">{{ formatDate(s.saved_at) }}</span>
<span class="text-[11px] text-slate-400">By: {{ s.is_mine ? 'me' : s.saved_by_name }}</span>
</div>
</div>
<div class="flex flex-col gap-2.5">
<button @click="viewSnapshot(s.snapshot_id)" class="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-brand-600 to-violet-600 text-white text-xs font-bold shadow-md hover:-translate-y-0.5 transition-all">View</button>
<button @click="openExportModal(s.snapshot_id)" class="px-5 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs font-medium hover:border-brand-300 transition-all">Export</button>
<button v-if="s.is_mine" @click="deleteSnapshot(s.snapshot_id)" class="px-5 py-2.5 rounded-2xl border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 text-xs font-medium hover:bg-red-50 dark:hover:bg-red-950/30 transition-all">Delete</button>
</div>
</div>
</div>
</div>
</template>
</div>

<!-- View Modal -->
<Teleport to="body">
<div v-if="showViewModal" class="fixed inset-0 z-[100] flex items-center justify-center">
<div class="absolute inset-0 bg-black/50 backdrop-blur-sm" @click="showViewModal = false"></div>
<div class="relative bg-white dark:bg-slate-900 rounded-3xl shadow-2xl w-full max-w-2xl mx-4 max-h-[80vh] overflow-hidden border border-slate-200 dark:border-slate-800">
<div class="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
<h3 class="text-lg font-bold text-slate-900 dark:text-white">Snapshot Result</h3>
<button @click="showViewModal = false" class="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400">X</button>
</div>
<div class="p-6 overflow-y-auto max-h-[60vh]">
<div v-if="viewLoading" class="flex items-center justify-center py-10"><Loader2 class="w-5 h-5 text-brand-500 animate-spin" /></div>
<div v-else class="prose prose-sm dark:prose-invert max-w-none text-slate-800 dark:text-slate-100" v-html="viewContent"></div>
</div>
</div>
</div>
</Teleport>

<!-- Export Modal -->
<Teleport to="body">
<div v-if="showExportModal" class="fixed inset-0 z-[100] flex items-center justify-center">
<div class="absolute inset-0 bg-black/50 backdrop-blur-sm" @click="showExportModal = false"></div>
<div class="relative bg-white dark:bg-slate-900 rounded-3xl shadow-2xl w-full max-w-sm mx-4 p-6 border border-slate-200 dark:border-slate-800">
<h3 class="text-lg font-bold text-slate-900 dark:text-white mb-2 text-center">Export Snapshot</h3>
<p class="text-sm text-slate-500 dark:text-slate-400 mb-6 text-center">Choose export format</p>
<div class="flex items-center gap-4">
<button @click="doExport('csv')" class="flex-1 flex flex-col items-center gap-3 px-4 py-5 rounded-2xl border-2 border-slate-200 dark:border-slate-700 hover:border-brand-400 hover:bg-brand-50 dark:hover:bg-brand-950/20 transition-all">
<FileDown class="w-7 h-7 text-emerald-600" />
<span class="text-sm font-bold text-slate-700 dark:text-slate-200">CSV</span>
</button>
<button @click="doExport('txt')" class="flex-1 flex flex-col items-center gap-3 px-4 py-5 rounded-2xl border-2 border-slate-200 dark:border-slate-700 hover:border-brand-400 hover:bg-brand-50 dark:hover:bg-brand-950/20 transition-all">
<FileDown class="w-7 h-7 text-blue-600" />
<span class="text-sm font-bold text-slate-700 dark:text-slate-200">TXT</span>
</button>
</div>
</div>
</div>
</Teleport>
</div>
</template>

<script setup>
import { Loader2, BarChart3, FileDown } from 'lucide-vue-next'
import MarkdownIt from 'markdown-it'
definePageMeta({ layout: 'default' })
const pageTitle = useState('pageTitle')
const pageSubtitle = useState('pageSubtitle')
pageTitle.value = 'Search Results'
pageSubtitle.value = 'Find saved snapshots across all questions'
const md = new MarkdownIt()
const toast = useToast()
const { formatDate, formatDateOnly } = useDate()
const loading = ref(true)
const snapshots = ref([])
const categories = ref([])
const showViewModal = ref(false)
const viewLoading = ref(false)
const viewContent = ref('')
const showExportModal = ref(false)
const exportSnapshotId = ref('')
const filters = reactive({ questionRef: '', categoryId: '', periodStart: '', periodEnd: '', text: '' })
const activeFilterCount = computed(() => { let c = 0; if (filters.questionRef) c++; if (filters.categoryId) c++; if (filters.periodStart) c++; if (filters.periodEnd) c++; if (filters.text) c++; return c })
const clearFilters = () => { filters.questionRef = ''; filters.categoryId = ''; filters.periodStart = ''; filters.periodEnd = ''; filters.text = '' }
const fetchSnapshots = async () => { loading.value = true; const params = new URLSearchParams(); if (filters.categoryId) params.append('category_id', filters.categoryId); if (filters.periodStart) params.append('period_start', filters.periodStart); if (filters.periodEnd) params.append('period_end', filters.periodEnd); if (filters.text) params.append('text', filters.text); if (filters.questionRef) params.append('question_ref', filters.questionRef); const { data } = await useApi(`/api/snapshots/search?${params.toString()}`); if (data) snapshots.value = data.snapshots || []; loading.value = false }
const fetchCategories = async () => { const { data } = await useApi('/api/categories'); if (data) categories.value = data.categories || [] }
const viewSnapshot = async (id) => { showViewModal.value = true; viewLoading.value = true; viewContent.value = ''; const { data } = await useApi(`/api/snapshots/${id}`); if (data && data.result_data) { const answer = typeof data.result_data === 'object' ? (data.result_data.answer || JSON.stringify(data.result_data, null, 2)) : String(data.result_data); viewContent.value = md.render(answer) } else { viewContent.value = '<p>No data</p>' }; viewLoading.value = false }
const openExportModal = (id) => { exportSnapshotId.value = id; showExportModal.value = true }
const doExport = async (format) => { showExportModal.value = false; const { data } = await useApi(`/api/snapshots/${exportSnapshotId.value}/export`, { method: 'POST', body: { format } }); if (data && data.download_url) window.open(data.download_url, '_blank') }
const deleteSnapshot = async (id) => { if (!confirm('Delete this snapshot?')) return; const { error } = await useApi(`/api/snapshots/${id}`, { method: 'DELETE' }); if (!error) { toast.success('Snapshot deleted'); fetchSnapshots() } else { toast.error(error || 'Failed to delete') } }
let debounce = null
watch(filters, () => { if (debounce) clearTimeout(debounce); debounce = setTimeout(fetchSnapshots, 400) }, { deep: true })
onMounted(() => { fetchSnapshots(); fetchCategories() })
</script>
<style scoped>.input-field { @apply w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400 transition-all; }</style>
