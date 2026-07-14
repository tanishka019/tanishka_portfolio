// src/utils/cn.js
// Classnames utility helper
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}
