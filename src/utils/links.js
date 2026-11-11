// Вспомогательные функции для ссылок. Это обычный JavaScript, не React —
// поэтому файл .js, а не .jsx, и лежит в utils/, а не в components/.

/**
 * Внешняя ли ссылка (ведёт на другой сайт)?
 * 'https://github.com/...' → true
 * '#projects', '/cv/resume.pdf', 'mailto:...' → false
 */
export function isExternalUrl(url) {
  return /^https?:\/\//.test(url)
}

/**
 * Атрибуты, которые нужно добавить внешней ссылке:
 * - target="_blank" — открыть в новой вкладке, чтобы посетитель не ушёл с портфолио;
 * - rel="noopener noreferrer" — защита: новая вкладка не получит доступ к нашей странице.
 * Для внутренних ссылок возвращаем пустой объект — ничего не добавляем.
 */
export function getExternalLinkProps(url) {
  return isExternalUrl(url) ? { target: '_blank', rel: 'noopener noreferrer' } : {}
}
