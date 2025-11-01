export default defineEventHandler(() => {
  // Route intentionally removed — client uses the articleService directly.
  throw createError({ statusCode: 410, statusMessage: 'Gone', data: 'This server route has been removed.' })
})
