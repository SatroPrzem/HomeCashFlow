<template>
  <section class="dashboard">
    <h2>Witaj w {{ appName }}</h2>
    <p class="lead">Tu będzie podsumowanie budżetu: saldo, wykresy, ostatnie transakcje.</p>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const appName = ref('HomeCashFlow')
</script>

<style scoped lang="scss">
.dashboard {
  max-width: 640px;

  h2 {
    margin-bottom: 0.5rem;
    color: var(--color-heading);
  }

  .lead {
    color: var(--color-text);
    opacity: 0.9;
  }
}
</style>
