export const navDelay = 1000;
export const loaderDelay = 2000;

// Props for a CSS entrance animation (see src/styles/TransitionStyles.js).
export const anim = (type, delay = 0) => ({
  className: `anim-${type}`,
  style: { '--delay': `${delay}ms` },
});

export const KEY_CODES = {
  ARROW_UP: 'ArrowUp',
  ARROW_UP_IE11: 'Up',
  ARROW_DOWN: 'ArrowDown',
  ARROW_DOWN_IE11: 'Down',
  ESCAPE: 'Escape',
  ESCAPE_IE11: 'Esc',
  TAB: 'Tab',
};
