export function scrollToSection(sectionId: string) {
  const target = document.getElementById(sectionId);
  if (!target) return;

  const header = document.querySelector('header');
  const offset = (header ? header.getBoundingClientRect().height : 72) + 12;
  const top = target.getBoundingClientRect().top + window.scrollY - offset;
  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  window.scrollTo({
    top: Math.max(0, top),
    behavior: reducedMotion ? 'auto' : 'smooth',
  });
}
