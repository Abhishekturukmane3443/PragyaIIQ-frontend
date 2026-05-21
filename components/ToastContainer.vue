<template>
  <Teleport to="body">
    <div class="fixed top-5 right-5 z-[200] space-y-3 pointer-events-none">
      <div
        v-for="t in toasts"
        :key="t.id"
        class="pointer-events-auto flex items-center gap-3 px-5 py-4 rounded-2xl shadow-2xl border backdrop-blur-sm min-w-[300px] max-w-[420px]"
        :class="toastClass(t.type)"
      >
        <div class="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0" :class="iconBgClass(t.type)">
          <CheckCircle v-if="t.type === 'success'" class="w-4 h-4 text-white" />
          <AlertCircle v-else-if="t.type === 'error'" class="w-4 h-4 text-white" />
          <Info v-else class="w-4 h-4 text-white" />
        </div>
        <p class="text-sm font-medium flex-1">{{ t.message }}</p>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { CheckCircle, AlertCircle, Info } from 'lucide-vue-next'

const { toasts } = useToast()

const toastClass = (type) => {
  const map = {
    success: 'bg-white dark:bg-slate-800 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200',
    error: 'bg-white dark:bg-slate-800 border-red-200 dark:border-red-800 text-red-800 dark:text-red-200',
    info: 'bg-white dark:bg-slate-800 border-brand-200 dark:border-brand-800 text-brand-800 dark:text-brand-200',
  }
  return map[type] || map.info
}

const iconBgClass = (type) => {
  const map = {
    success: 'bg-emerald-500',
    error: 'bg-red-500',
    info: 'bg-brand-500',
  }
  return map[type] || map.info
}
</script>
