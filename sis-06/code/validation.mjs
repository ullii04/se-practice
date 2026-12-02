export function validRequest(pages, mode) {
  return /^(?:[1-9][0-9]?|100)$/.test(pages) && (mode === 'mono' || mode === 'color');
}
