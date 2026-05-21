<template>
  <div></div>
</template>

<script setup>
definePageMeta({ layout: false })

if (import.meta.client) {
  const token = localStorage.getItem('pragyaiq_token')
  if (token) {
    navigateTo('/discover', { replace: true })
  } else {
    navigateTo('/login', { replace: true })
  }
}
</script>
