const DEFAULT_OFFSET = 112;

export function scrollToSection(id: string, offset = DEFAULT_OFFSET) {
  const target = document.getElementById(id.replace(/^#/, ""));
  if (!target) return;

  const top = target.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: "smooth" });
}

export function scrollToHash(href: string, offset = DEFAULT_OFFSET) {
  const id = href.startsWith("#") ? href.slice(1) : href;
  scrollToSection(id, offset);
}
