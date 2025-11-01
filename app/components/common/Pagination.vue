<template>
  <div class="pagination">
    <button
      v-for="page in visiblePages"
      :key="page"
      :class="['pagination__button', { 'pagination__button--active': page === currentPage }]"
      @click="goToPage(page)"
    >
      {{ page }}
    </button>
    
    <button
      class="pagination__button pagination__button--next"
      :disabled="currentPage === totalPages"
      @click="nextPage"
    >
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'

interface Props {
  totalPages: number
  initialPage?: number
  maxVisible?: number
}

const props = withDefaults(defineProps<Props>(), {
  initialPage: 1,
  maxVisible: 5
})

const emit = defineEmits<{
  pageChange: [page: number]
}>()

const currentPage = ref(props.initialPage)

const visiblePages = computed(() => {
  const pages: number[] = []
  const start = Math.max(1, currentPage.value - Math.floor(props.maxVisible / 2))
  const end = Math.min(props.totalPages, start + props.maxVisible - 1)
  
  for (let i = start; i <= end; i++) {
    pages.push(i)
  }
  
  return pages
})

const goToPage = (page: number) => {
  if (page >= 1 && page <= props.totalPages) {
    currentPage.value = page
    emit('pageChange', page)
  }
}

const nextPage = () => {
  if (currentPage.value < props.totalPages) {
    goToPage(currentPage.value + 1)
  }
}

watch(() => props.initialPage, (newPage) => {
  currentPage.value = newPage
})
</script>

<style lang="scss" scoped>
.pagination {
  display: flex;
  align-items: center;
  gap: 8px;

  &__button {
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: none;
    border-radius: 14px;
    background-color: $muted-bg;
    color: $text-color;
    font-size: 16px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease;
    user-select: none;

    &:hover:not(:disabled):not(&--active) {
      background-color: darken($muted-bg, 4%);
    }

    &--active {
      background-color: $primary-color;
      color: $button-text-color;
      cursor: default;
    }

    &--next {
      svg {
        display: block;
      }

      &:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }
    }
  }
}

@media (max-width: 600px) {
  .pagination {
    gap: 6px;

    &__button {
      width: 40px;
      height: 40px;
      font-size: 14px;
    }
  }
}
</style>

