let lenisInstance: any = null;
export const setLenis = (l: any) => { lenisInstance = l; };
export const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenisInstance) lenisInstance.scrollTo(el, { offset: -80, duration: 1.2 });
  else el.scrollIntoView({ behavior: 'smooth' });
};