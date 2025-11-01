<template>
  <div class="articles-list">
    <ArticleCard
      v-for="article in articles"
      :key="article.id"
      :article="article"
    />
  </div>
</template>

<script setup lang="ts">
import { defineProps } from 'vue'
import ArticleCard from '~/components/articles/ArticleCard.vue'
import type { Article } from '~/shared/types/article'

defineProps<{ articles: Article[] }>()
</script>

<style lang="scss" scoped>
.articles-list {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: $grid-gap;
  justify-items: center;
}

@media (max-width: 1199px) {
  .articles-list {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .articles-list {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .articles-list {
    grid-template-columns: 1fr;
  }
}
</style>
