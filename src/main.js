// --- Mobile Nav Toggle ---
const toggleBtn = document.querySelector('#nav-toggle')
const nav = document.querySelector('#primary-nav')
const overlay = document.querySelector('#menu-overlay')
const iconHamburger = document.querySelector('#icon-hamburger')
const iconClose = document.querySelector('#icon-close')
const toggleLabel = toggleBtn.querySelector('.sr-only')

toggleBtn.addEventListener('click', () => {
  const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true'

  toggleBtn.setAttribute('aria-expanded', String(!isOpen))
  toggleLabel.textContent = isOpen ? 'Open menu' : 'Close menu'
  nav.classList.toggle('max-lg:hidden')
  overlay.classList.toggle('hidden')
  iconHamburger.classList.toggle('hidden')
  iconClose.classList.toggle('hidden')
})
