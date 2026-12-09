import { prefersReducedMotion } from './utils';

export function highlightSkillCategory(categoryId: string): boolean {
  const cell = document.querySelector<HTMLElement>(
    `[data-skill-cat="${categoryId}"]`
  );
  if (!cell) return false;

  cell.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'center',
  });

  document
    .querySelectorAll<HTMLElement>('[data-skill-cat].is-highlighted')
    .forEach((el) => el.classList.remove('is-highlighted'));
  cell.classList.add('is-highlighted');

  clearTimeout(window.__skillHighlightTimer);
  window.__skillHighlightTimer = setTimeout(() => {
    cell.classList.remove('is-highlighted');
  }, 2600);

  return true;
}
