export function validRequest(pages, mode) {
  return typeof pages === 'string' && /^(?:[1-9][0-9]?|100)$/.test(pages) && (mode === 'mono' || mode === 'color');
}
