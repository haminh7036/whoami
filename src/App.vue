<script setup>
import { onMounted, onUnmounted } from 'vue'
import Navbar from './components/Navbar.vue'
import Hero from './components/Hero.vue'
import About from './components/About.vue'
import Experience from './components/Experience.vue'
import Projects from './components/Projects.vue'
import Skills from './components/Skills.vue'
import Contact from './components/Contact.vue'
import Footer from './components/Footer.vue'
import BackToTop from './components/BackToTop.vue'
import { useNavigation } from './composables/useNavigation.js'

const { mountNavigation, unmountNavigation } = useNavigation()

onMounted(() => {
  mountNavigation()
})

onUnmounted(() => {
  unmountNavigation()
})
</script>

<template>
  <div class="min-h-dvh flex flex-col bg-[var(--color-paper)] text-[var(--color-ink-2)]">
    <a href="#main" class="skip-link">Skip to content</a>
    <Navbar />
    <main id="main" class="flex-1">
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
    </main>
    <Footer />
    <BackToTop />
  </div>
</template>
