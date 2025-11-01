import { apiClient } from './apiClient'
import type { Article } from 'types/article'

export async function getArticles(): Promise<Article[]> {
  return await apiClient<Article[]>('/qtim-test-work/posts/')
}

export async function getArticle(id: string): Promise<Article> {
  return await apiClient<Article>(`/qtim-test-work/posts/${id}`)
}
