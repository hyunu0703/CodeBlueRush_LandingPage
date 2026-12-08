(() => {
  'use strict';
  // Mirrors PatientHealth.CalculateImpactDamage: km/h -> HP percentage points.
  function calculateDamage(speed) {
    if (speed <= 0) return 0;
    if (speed < 30) return speed * (2 / 30);
    if (speed < 60) return 2 + (speed - 30) * 0.1;
    if (speed < 80) return 5 + (speed - 60) * 0.15;
    if (speed < 100) return 8 + (speed - 80) * 0.2;
    if (speed < 120) return 12 + (speed - 100) * 0.3;
    return 18;
  }
  const angleInput = document.querySelector('#angle');
  if (angleInput) {
    const updateImpact = () => {
      const angle = Number(angleInput.value);
      const speed = Math.max(0, 60 * Math.cos(angle * Math.PI / 180));
      document.querySelector('#angle-value').value = `${angle}°`;
      document.querySelector('#angle-visual').textContent = `${angle}°`;
      document.querySelector('#impact-speed').innerHTML = `${speed.toFixed(1)} <small>km/h</small>`;
      document.querySelector('#impact-damage').innerHTML = `${calculateDamage(speed).toFixed(1)} <small>%p</small>`;
      document.querySelector('.other-car').style.transform = `rotate(${90 - angle}deg)`;
    };
    angleInput.addEventListener('input', updateImpact);
    updateImpact();
  }
  const links = [...document.querySelectorAll('.nav a')];
  const sections = links.map(link => document.querySelector(link.getAttribute('href')));
  const progress = document.querySelector('.reading-progress');
  let scheduled = false;
  const updateScroll = () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = `${total > 0 ? Math.min(100, window.scrollY / total * 100) : 0}%`;
    let active = 0;
    sections.forEach((section, index) => { if (section && section.getBoundingClientRect().top <= 180) active = index; });
    links.forEach((link, index) => {
      if (index === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    scheduled = false;
  };
  const scheduleUpdate = () => {
    if (!scheduled) { scheduled = true; window.requestAnimationFrame(updateScroll); }
  };
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('load', scheduleUpdate);
  updateScroll();
})();
