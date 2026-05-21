<template>
  <div class="flex h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
    <!-- Sidebar -->
    <aside class="w-[260px] bg-white dark:bg-slate-900 border-r border-slate-200/80 dark:border-slate-800 flex flex-col shadow-sm">
      <!-- Logo -->
      <div class="p-6 border-b border-slate-100 dark:border-slate-800">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-2xl bg-gradient-to-br from-brand-500 to-violet-600 flex items-center justify-center shadow-lg shadow-brand-500/20">
            <Zap class="w-5 h-5 text-white" />
          </div>
          <div>
            <span class="font-extrabold text-slate-900 dark:text-white text-lg tracking-tight">PragyaIQ</span>
            <p class="text-[10px] text-slate-400 font-medium -mt-0.5">Intelligent Querying</p>
          </div>
        </div>
      </div>

      <!-- Nav -->
      <nav class="flex-1 p-4 space-y-2">
        <NuxtLink to="/discover" class="nav-item" active-class="nav-active">
          <div class="nav-icon"><Search class="w-4 h-4" /></div>
          Discover + Execute
        </NuxtLink>
        <NuxtLink to="/create" class="nav-item" active-class="nav-active">
          <div class="nav-icon"><Plus class="w-4 h-4" /></div>
          Create / Edit
        </NuxtLink>
        <NuxtLink to="/search" class="nav-item" active-class="nav-active">
          <div class="nav-icon"><BarChart3 class="w-4 h-4" /></div>
          Search Results
        </NuxtLink>
        <NuxtLink to="/how-to-use" class="nav-item" active-class="nav-active">
          <div class="nav-icon"><Zap class="w-4 h-4" /></div>
          How to Use
        </NuxtLink>
      </nav>
    </aside>

    <!-- Main -->
    <div class="flex-1 flex flex-col overflow-hidden">
      <!-- Top Bar -->
      <header class="h-[72px] bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between px-8">
        <div>
          <h1 class="text-xl font-bold text-slate-900 dark:text-white">{{ pageTitle }}</h1>
          <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{{ pageSubtitle }}</p>
        </div>
        <div class="flex items-center gap-3">
          <!-- Theme Toggle -->
          <button @click="toggleTheme" class="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-all">
            <Sun v-if="$colorMode.value === 'dark'" class="w-5 h-5" />
            <Moon v-else class="w-5 h-5" />
          </button>

          <!-- Profile Dropdown -->
          <div class="relative">
            <button @click="showDropdown = !showDropdown" class="flex items-center gap-3 pl-3 pr-4 py-2 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-700">
              <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-violet-600 flex items-center justify-center text-xs font-bold text-white shadow-md shadow-brand-500/20">
                {{ userInitials }}
              </div>
              <div class="text-left">
                <p class="text-sm font-semibold text-slate-800 dark:text-white leading-tight">{{ userName }}</p>
                <p class="text-[10px] text-slate-400">{{ userRole }}</p>
              </div>
              <ChevronDown class="w-4 h-4 text-slate-400" />
            </button>

            <div v-if="showDropdown" class="absolute right-0 top-14 w-56 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 py-2 z-50">
              <div class="px-4 py-3 border-b border-slate-100 dark:border-slate-800">
                <p class="text-sm font-bold text-slate-900 dark:text-white">{{ userName }}</p>
                <p class="text-xs text-slate-400 mt-0.5">{{ userEmail }}</p>
                <span class="inline-block mt-2 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300 capitalize">{{ userRole }}</span>
              </div>
              <button @click="navigateTo('/profile')" class="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-left">
                <User class="w-4 h-4" /> Profile
              </button>
              <button @click="handleLogout" class="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors text-left">
                <LogOut class="w-4 h-4" /> Sign Out
              </button>
            </div>
          </div>
        </div>
      </header>

      <!-- Page Content -->
      <main class="flex-1 overflow-y-auto">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Zap, Search, Plus, BarChart3, Sun, Moon, ChevronDown, User, LogOut } from 'lucide-vue-next'

const { user, logout } = useAuth()
const colorMode = useColorMode()
const showDropdown = ref(false)

const pageTitle = useState('pageTitle', () => '')
const pageSubtitle = useState('pageSubtitle', () => '')

const userName = computed(() => user.value?.display_name || 'User')
const userEmail = computed(() => user.value?.email || '')
const userRole = computed(() => user.value?.role || 'analyst')
const userInitials = computed(() => {
  const name = userName.value
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
})

const toggleTheme = () => {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}

const handleLogout = () => {
  logout()
}

// Close dropdown on outside click
if (import.meta.client) {
  document.addEventListener('click', (e) => {
    if (!(e.target).closest('.relative')) {
      showDropdown.value = false
    }
  })
}
</script>

<style scoped>
.nav-item {
  @apply flex items-center gap-3 px-4 py-3.5 rounded-2xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm transition-all;
}
.nav-active {
  @apply bg-brand-50 dark:bg-brand-950/50 text-brand-700 dark:text-brand-300 font-semibold border border-brand-100 dark:border-brand-900/50 shadow-sm;
}
.nav-icon {
  @apply w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center;
}
.nav-active .nav-icon {
  @apply bg-brand-100 dark:bg-brand-900/50;
}
</style>
