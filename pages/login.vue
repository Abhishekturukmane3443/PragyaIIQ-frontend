<template>
  <div class="min-h-screen flex">
    <!-- Left panel - Branding -->
    <div
      class="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800 p-12 flex-col justify-between relative overflow-hidden"
    >
      <!-- Background decoration -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        <div class="absolute bottom-20 right-20 w-96 h-96 bg-purple-300 rounded-full blur-3xl"></div>
      </div>

      <div class="relative z-10">
        <div class="flex items-center gap-3">
          <div
            class="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center"
          >
            <Brain class="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 class="text-2xl font-bold text-white">PragyaIQ</h1>
            <p class="text-blue-100 text-sm">Intelligent Querying</p>
          </div>
        </div>
      </div>

      <div class="relative z-10">
        <h2 class="text-4xl font-bold text-white leading-tight mb-4">
          Deep wisdom meets<br />modern data.
        </h2>
        <p class="text-blue-100 text-lg leading-relaxed max-w-md">
          Ask questions in natural language. Get instant insights from your database. Powered by AI
          intelligence.
        </p>
      </div>

      <div class="relative z-10">
        <p class="text-blue-200 text-sm">&#x092A;&#x094D;&#x0930;&#x091C;&#x094D;&#x091E;&#x093E; &#x2014; The wisdom of deep intelligence</p>
      </div>
    </div>

    <!-- Right panel - Login form -->
    <div class="flex-1 flex items-center justify-center p-8 bg-white dark:bg-slate-900">
      <div class="w-full max-w-md">
        <!-- Mobile logo -->
        <div class="lg:hidden flex items-center gap-3 mb-8">
          <div
            class="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center"
          >
            <Brain class="w-5 h-5 text-white" />
          </div>
          <h1 class="text-xl font-bold text-slate-800 dark:text-white">PragyaIQ</h1>
        </div>

        <div class="mb-8">
          <h2 class="text-2xl font-bold text-slate-800 dark:text-white mb-2">Welcome back</h2>
          <p class="text-slate-500 dark:text-slate-400">Sign in with your Metabase account to continue</p>
        </div>

        <!-- Error message -->
        <div v-if="errorMsg" class="mb-5 p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-sm text-red-700 dark:text-red-300">
          {{ errorMsg }}
        </div>

        <form @submit.prevent="handleSubmit" class="space-y-5">
          <div>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email <span class="text-red-500">*</span></label>
            <div class="relative">
              <Mail
                class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
              />
              <input
                type="email"
                v-model="email"
                placeholder="Enter your email"
                class="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Password <span class="text-red-500">*</span></label>
            <div class="relative">
              <LockIcon
                class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
              />
              <input
                :type="showPassword ? 'text' : 'password'"
                v-model="password"
                placeholder="Enter your password"
                class="w-full pl-11 pr-11 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
              <button
                type="button"
                @click="showPassword = !showPassword"
                class="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <EyeOff v-if="showPassword" class="w-4 h-4" />
                <Eye v-else class="w-4 h-4" />
              </button>
            </div>
          </div>

          <button
            type="submit"
            :disabled="formLoading"
            class="w-full flex items-center justify-center gap-2 py-3 px-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium rounded-xl hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-blue-500/20"
          >
            <div
              v-if="formLoading"
              class="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"
            ></div>
            <template v-else>
              Sign In
              <ArrowRight class="w-4 h-4" />
            </template>
          </button>
        </form>

        <p class="text-center text-xs text-slate-400 mt-8">Secured by Metabase Authentication</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Brain, Mail, Lock as LockIcon, ArrowRight, Eye, EyeOff } from 'lucide-vue-next'

definePageMeta({
  layout: false,
})

const { login } = useAuth()

const email = ref('')
const password = ref('')
const formLoading = ref(false)
const showPassword = ref(false)
const errorMsg = ref('')

const handleSubmit = async () => {
  if (!email.value || !password.value) {
    errorMsg.value = 'Please enter both email and password'
    return
  }

  formLoading.value = true
  errorMsg.value = ''

  const { success, error } = await login(email.value, password.value)
  if (success) {
    navigateTo('/discover')
  } else {
    errorMsg.value = error || 'Invalid credentials. Please try again.'
  }
  formLoading.value = false
}
</script>
