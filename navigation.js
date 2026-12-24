const topLink = document.querySelector('.back-top');
function updateTopLink() {
  topLink.hidden = window.scrollY < window.innerHeight;
}
window.addEventListener('scroll', updateTopLink, {passive: true});
window.addEventListener('resize', updateTopLink);
updateTopLink();
