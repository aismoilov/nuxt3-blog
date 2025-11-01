<template>
  <section class="articles-page" ref="articlesTop">
    <div v-if="isLoading">Loading articles...</div>
    <div v-else class="articles-page__content">
      <h1 class="title">Articles</h1>
      <ArticlesList :articles="articles" />
      <div class="pagination-wrap" v-if="totalPages > 1">
        <Pagination
          :total-pages="totalPages"
          :initial-page="currentPage"
          :max-visible="5"
          @page-change="handlePageChange"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import ArticlesList from '~/components/articles/ArticlesList.vue'
import Pagination from '~/components/common/Pagination.vue'

import { useArticles } from '~/composables/useArticles'
import { onMounted, ref, nextTick, watch } from 'vue'
import { clamp } from '../shared/lib/clamp'
import { useRoute, useRouter } from 'vue-router'

const PER_PAGE = 10
const articlesTop = ref<HTMLElement | null>(null)
const route = useRoute()
const router = useRouter()

const {
  paginatedArticles,
  currentPage,
  totalPages,
  fetchArticles,
  isLoading,
  error,
  goToPage
} = useArticles({ perPage: PER_PAGE })

const articles = paginatedArticles

function scrollToTop() {
  nextTick(() => {
    if (articlesTop.value) {
      articlesTop.value.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  })
}

function handlePageChange(page: number) {
  goToPage(page)
  router.replace({ query: { ...route.query, page: String(page) } }).catch(() => {})
  scrollToTop()
}

onMounted(async () => {
  const pageNum = Number(route.query.page ?? 1) || 1
  await fetchArticles()
  if (pageNum && pageNum > 0) {
    const clamped = clamp(pageNum, 1, totalPages.value || 1)
    goToPage(clamped)
    if (clamped !== pageNum) {
      router.replace({ query: { ...route.query, page: String(clamped) } }).catch(() => {})
    }
  }
})

watch(
  () => route.query.page,
  async (newVal) => {
    const pageNum = Number(route.query.page ?? 1) || 1
    if (!pageNum) return
    if (totalPages.value === 0) {
      await fetchArticles()
    }
    if (pageNum !== currentPage.value) {
  const clamped = clamp(pageNum, 1, totalPages.value || 1)
      goToPage(clamped)
      scrollToTop()
    }
  }
)
</script>

<style lang="scss" scoped>
.articles-page {
  margin: 40px 0;
  min-height: 400px;

  &__content {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }  
}

.pagination-wrap {
  margin-top: 12px;
  display: flex;
}

.title {
  font-size: 32px;
  margin: 18px 0 6px 0;
  color: $text-color;
  line-height: 1.05;
}
</style>
