import { ref, computed, type Ref, type ComputedRef } from 'vue'
import type { Article } from 'types/article'
import { getArticles } from '~/shared/services/articleService'

export interface UseArticlesResult {
  allArticles: Ref<Article[]>
  paginatedArticles: ComputedRef<Article[]>
  currentPage: Ref<number>
  totalPages: ComputedRef<number>
  isLoading: Ref<boolean>
  error: Ref<Error | null>
  fetchArticles: () => Promise<void>
  nextPage: () => void
  prevPage: () => void
  goToPage: (page: number) => void
}

interface UseArticlesOptions {
  perPage?: number
}

export function useArticles(options: UseArticlesOptions = {}): UseArticlesResult {
  const perPage = options.perPage ?? 10

  const allArticles = ref<Article[]>([])
  const currentPage = ref(1)
  const isLoading = ref(false)
  const error = ref<Error | null>(null)

  const totalPages = computed(() =>
    Math.ceil(allArticles.value.length / perPage)
  )

  const paginatedArticles = computed(() => {
    const start = (currentPage.value - 1) * perPage
    return allArticles.value.slice(start, start + perPage)
  })

  async function fetchArticles() {
    try {
      isLoading.value = true
      error.value = null
      const data = await getArticles()
      allArticles.value = data.map((article: Article) => ({
        ...article,
        // TODO delete when images from API will be available
        image: 'https://picsum.photos/seed/picsum/200/300'
      }))
    } catch (err: unknown) {
      if (err instanceof Error) error.value = err
      else error.value = new Error(String(err ?? 'Unknown error'))
    } finally {
      isLoading.value = false
    }
  }

  function nextPage() {
    if (currentPage.value < totalPages.value) currentPage.value++
  }

  function prevPage() {
    if (currentPage.value > 1) currentPage.value--
  }

  function goToPage(page: number) {
    if (page >= 1 && page <= totalPages.value) currentPage.value = page
  }

  return {
    allArticles,
    paginatedArticles,
    currentPage,
    totalPages,
    isLoading,
    error,
    fetchArticles,
    nextPage,
    prevPage,
    goToPage,
  }
}
