// SKLEJA KLASY, POMIJA PUSTE: cx('btn', isActive && 'active') → 'btn active' / 'btn'
export function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}
