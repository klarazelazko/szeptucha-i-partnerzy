/**
 * Skleja nazwy klas CSS, pomijając puste wartości (false, null, undefined, '').
 * Przykład: cx('btn', isActive && 'active') → 'btn active' albo 'btn'.
 */
export function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}
