const navBtn = document.getElementById('navMenuBtn');
const iconEl = navBtn.children[0];
const mobileNav = document.getElementById('mobileNav');

console.log(iconEl);

navBtn.addEventListener('click', () => {
  const isMobileHidden = mobileNav?.classList.toggle('hidden');
  const shouldShowCloseIcon = !isMobileHidden;
  shouldShowCloseIcon ? iconEl.icon.add("x") : iconEl.icon.add("user")
  if (shouldShowCloseIcon) {
    iconEl.icon.add("x");
} else {
    iconEl.icon.add("menu");
}
});

document.querySelectorAll(".year").forEach(yearEl => {
    yearEl.innerHTML = new Date().getFullYear();
});

const elements = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
});

elements.forEach((el) => observer.observe(el));
