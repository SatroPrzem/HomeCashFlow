<template>
  <div class="app" id="app">
    <header class="header">
      <h1 class="logo">HomeCashFlow</h1>
      <nav class="nav">
        <RouterLink to="/">Dashboard</RouterLink>
        <RouterLink to="/transactions">Transakcje</RouterLink>
        <button type="button" class="theme-toggle" aria-label="Przełącz motyw" @click="toggleTheme">
          <svg
            v-if="theme === 'dark'"
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" />
            <path
              d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
            />
          </svg>
          <svg
            v-else
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        </button>
      </nav>
    </header>
    <main class="main">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { RouterLink, RouterView } from 'vue-router'
import { THEME_KEY, type Theme } from '@apptypes/theme'

const theme = ref<Theme | null>(null)

const applyTheme = (theme: Theme) => {
  document.documentElement.classList.remove('theme-light', 'theme-dark')
  document.documentElement.classList.add(`theme-${theme}`)
}

const toggleTheme = () => {
  const nextTheme: Theme = theme.value === 'dark' ? 'light' : 'dark'
  theme.value = nextTheme
  localStorage.setItem(THEME_KEY, nextTheme)
  applyTheme(nextTheme)
}

watch(theme, (newTheme) => {
  applyTheme(newTheme as Theme)
})

onMounted(() => {
  const storedTheme = localStorage.getItem(THEME_KEY)

  if (storedTheme) {
    theme.value = storedTheme as Theme
    applyTheme(storedTheme as Theme)
  } else {
    theme.value = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      theme.value = e.matches ? 'dark' : 'light'
    })
  }
})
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

    .theme-toggle {
      padding: 0.5rem 1rem;
      color: var(--color-text);
      background: transparent;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .theme-toggle:hover {
      background: var(--color-background-mute);
    }
  }

  .main {
    flex: 1;
    padding: 1.5rem;
  }
}
</style>
