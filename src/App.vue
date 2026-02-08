<template>
  <div class="app" id="app">
    <header class="header">
      <h1 class="logo">HomeCashFlow</h1>
      <nav class="nav">
        <RouterLink to="/">Dashboard</RouterLink>
        <RouterLink to="/transactions">Transakcje</RouterLink>
      </nav>
    </header>
    <main class="main">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<style scoped lang="scss">
.app {
  max-width: 1440px;
  min-height: 100vh;
  margin: 0 auto;
  font-weight: normal;
  display: flex;
  flex-direction: column;

  .header {
    padding: 1rem 1.5rem;
    border-bottom: 1px solid var(--color-border);
    display: flex;
    align-items: center;
    gap: 2rem;

    .logo {
      font-size: 1.25rem;
      font-weight: 600;
      color: var(--color-heading);
    }

    .nav {
      display: flex;
      gap: 0.5rem;
    }

    .nav a {
      padding: 0.5rem 1rem;
      color: var(--color-text);
      text-decoration: none;
      border-radius: 4px;
    }

    .nav a:hover {
      background: var(--color-background-mute);
    }

    .nav a.router-link-active {
      font-weight: 600;
      background: var(--color-background-mute);
    }
  }

  .main {
    flex: 1;
    padding: 1.5rem;
  }
}
</style>
