// Retrieval Service. Сейчас база маленькая и отдаётся модели целиком —
// это НЕ RAG. Позже здесь появится семантический поиск по `query`.
export function createRetrievalService(provider) {
  return { retrieve: () => provider.getDocuments() }
}
