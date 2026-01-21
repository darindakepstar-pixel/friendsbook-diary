window.addEventListener('scroll', function() {
  const profile = document.getElementById('profile');
  const triggerPoint = window.innerHeight / 2;

  if (window.scrollY > triggerPoint) {
    profile.classList.add('visible');
  }
});
