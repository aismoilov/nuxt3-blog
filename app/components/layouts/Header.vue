<template>
  <header class="header">
    <div class="header-inner">
      <NuxtLink to="/" class="logo" aria-label="Homepage">QTIM</NuxtLink>

      <nav class="desktop-nav">
        <a href="#" class="nav-link">Works</a>
        <a href="#" class="nav-link">About</a>
        <button class="lang" aria-label="change language" title="Switch language">
          <span class="flag" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 60 30" xmlns="http://www.w3.org/2000/svg" role="img">
              <rect width="60" height="30" fill="#012169"/>
              <path d="M0 0 L60 30 M60 0 L0 30" stroke="#fff" stroke-width="6"/>
              <path d="M0 0 L60 30 M60 0 L0 30" stroke="#C8102E" stroke-width="4"/>
              <rect x="25" width="10" height="30" fill="#fff"/>
              <rect y="10" width="60" height="10" fill="#fff"/>
              <rect x="27" width="6" height="30" fill="#C8102E"/>
              <rect y="12" width="60" height="6" fill="#C8102E"/>
            </svg>
          </span>
        </button>
        <button class="cta">Let's work</button>
      </nav>

      <button
        class="burger"
        :class="{ open: isOpen }"
        @click="toggle"
        :aria-expanded="isOpen"
        aria-label="Toggle menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>

    <transition name="fade">
      <div v-if="isOpen" class="mobile-menu" @click.self="close">
        <div class="mobile-menu-inner">
          <div class="mobile-header">
            <button class="mobile-close" aria-label="Close menu" @click="close">✕</button>
          </div>
          <a href="#" class="mobile-link" @click="close">Works</a>
          <a href="#" class="mobile-link" @click="close">About</a>
          <div class="mobile-actions">
            <button class="lang">EN</button>
            <button class="cta">Let's work</button>
          </div>
        </div>
      </div>
    </transition>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const isOpen = ref(false)
function toggle() { isOpen.value = !isOpen.value }
function close() { isOpen.value = false }
</script>

<style lang="scss" scoped>
.header {
  width: 100%;
  background: $bg;
}

.header-inner {
  max-width: $content-max-width;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
}

.logo {
  font-weight: 700;
  letter-spacing: 1px;
}

.desktop-nav {
  display: none;
  align-items: center;
  gap: 12px;
}

.nav-link {
  color: $text-color;
  text-decoration: none;
}

.lang {
  border-radius: 50%;
  width: 48px;
  height: 48px;
  border: 1px solid $border-color;
  background: $bg;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6px;
  box-shadow: 0 2px 8px $shadow-color;
}

.lang .flag {
  display: flex;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  overflow: hidden;
  background: $bg;
  align-items: center;
  justify-content: center;
}

.cta {
  padding: 8px 14px;
  border-radius: 20px;
  background: $primary-color;
  color: $button-text-color;
  border: none;
}

.burger {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 36px;
  height: 28px;
  background: transparent;
  border: none;
}

.burger span {
  display: block;
  height: 3px;
  background: $text-color;
  border-radius: 2px;
  transition: transform .25s, opacity .25s;
}

.burger.open span:nth-child(1) {
  transform: translateY(8px) rotate(45deg);
}

.burger.open span:nth-child(2) {
  opacity: 0;
}

.burger.open span:nth-child(3) {
  transform: translateY(-8px) rotate(-45deg);
}

.mobile-menu {
  position: fixed;
  inset: 0;
  background: rgba($overlay-color, .5);
  display: flex;
  align-items: flex-start;
  justify-content: flex-end;
  z-index: 50;
}

.mobile-menu-inner {
  width: 260px;
  background: $bg;
  min-height: 100vh;
  padding: 40px 20px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.mobile-header {
  display: flex;
  justify-content: flex-end;
}

.mobile-close {
  background: transparent;
  border: none;
  font-size: 22px;
  line-height: 1;
  width: 40px;
  height: 40px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: $text-color;
}
.mobile-close:focus {
  outline: 2px solid rgba($primary-color, 0.2);
  outline-offset: 2px;
}

.mobile-link {
  font-size: 18px;
  text-decoration: none;
  color: $text-color;
}

.mobile-actions {
  margin-top: auto;
  display: flex;
  gap: 12px;
  align-items: center;
}

@media (min-width: 768px) {
  .burger {
    display: none;
  }

  .desktop-nav {
    display: flex;
  }

  .mobile-menu {
    display: none;
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity .2s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
