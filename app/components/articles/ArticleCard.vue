<template>
  <NuxtLink
    :to="`/article/${article.id}`"
    class="article-card"
    @mouseenter="hover = true"
    @mouseleave="hover = false"
  >
    <div class="image-wrapper">
      <img :src="article.image" :alt="article.title" />
    </div>

    <div class="content">
      <h3 class="title">{{ article.title }}</h3>
      <p class="preview">{{ article.preview }}</p>

      <span class="read-more">Read more</span>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import { ref, defineProps } from 'vue'
import type { Article } from '~/shared/types/article'

defineProps<{ article: Article }>()
const hover = ref(false)
</script>

<style lang="scss" scoped>
.article-card {
  width: 260px;
  display: flex;
  flex-direction: column;
  cursor: pointer;
  transition: transform 0.3s ease;
  will-change: transform;
  text-decoration: none;
  color: inherit;
  -webkit-tap-highlight-color: transparent;
}

.article-card:hover {
  transform: translateY(-4px);
}

.image-wrapper {
  width: 100%;
  height: 160px;
  overflow: hidden;
}

.image-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
  border-radius: 0;
}

.article-card:hover .image-wrapper img {
  transform: scale(1.05);
}

.content {
  margin-top: 10px;
  min-height: 56px;
}

.title {
  font-size: 15px;
  font-weight: 600;
  color: $text-color;
  margin: 0;
  line-height: 1.4;
}

.preview {
  font-size: 14px;
  color: $muted-color;
  margin-top: 6px;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.read-more {
  display: inline-block;
  margin-top: 8px;
  font-size: 14px;
  font-weight: 500;
  color: $accent-color;
  text-decoration: none;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s ease;
}

.article-card:hover .read-more {
  opacity: 1;
  visibility: visible;
}
</style>
