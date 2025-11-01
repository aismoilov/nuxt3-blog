<template>
  <section class="article-page">
    <div v-if="pending">Loading...</div>
    <div v-else-if="error">
      <p class="error">{{ error.message || 'Failed to load article' }}</p>
    </div>
    <div v-else>
      <ArticleDetail :article="data" />
    </div>
  </section>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import ArticleDetail from '~/components/articles/ArticleDetail.vue'
import { getArticle } from '~/shared/services/articleService'
import type { Article } from 'types/article'

const route = useRoute()
const id = route.params.id as string

const { data, pending, error } = useAsyncData<Article | null>(`article-${id}`, () => getArticle(id))
</script>

<style scoped lang="scss">
.article-page { padding: 24px 16px }
.error { color: red }
</style>
