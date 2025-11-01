<template>
  <article class="article-detail">
    <div class="content">
      <h1 class="title">{{ article.title }}</h1>
      <p class="meta">{{ formattedDate }}</p>
    </div>

    <div class="hero">
      <img :src="article.image" :alt="article.title" />
    </div>

    <div class="content">
      <div class="description" v-html="article.description"></div>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { Article } from 'types/article'
import { computed } from 'vue'

const props = defineProps<{ article: Article }>()

const formattedDate = computed(() => {
  try {
    return new Date(props.article.createdAt).toLocaleDateString()
  } catch (e) {
    return props.article.createdAt
  }
})
</script>

<style lang="scss" scoped>
.article-detail {
  max-width: $content-max-width;
  margin: 0 auto;

  .content {
    padding: 0 8px;

    .title {
      font-size: 32px;
      margin: 18px 0 6px 0;
      color: $text-color;
      line-height: 1.05;
    }

    .meta {
      color: $muted-color;
      margin-bottom: 12px;
    }

    .description {
      color: $text-color;
      line-height: 1.7;
    }
  }

  .hero {
    width: 100%;
    margin-top: 12px;

    img {
      width: 100%;
      height: auto;
      display: block;
    }
  }
}
</style>
