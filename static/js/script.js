document.addEventListener('DOMContentLoaded', () => {
	const dropdownWrapper = document.querySelector('.nav-dropdown');
	const dropdownButton = document.querySelector('.dropdown-button');
	const dropdownList = document.querySelector('.dropdown-list');
  
	if (!dropdownWrapper || !dropdownButton || !dropdownList) return;
  
	// Set initial accessibility attributes
	dropdownButton.setAttribute('type', 'button');
	dropdownButton.setAttribute('aria-expanded', 'false');
	dropdownButton.setAttribute('aria-haspopup', 'true');
  
	const openMenu = () => {
	  dropdownList.classList.add('is-open');
	  dropdownButton.setAttribute('aria-expanded', 'true');
	};
  
	const closeMenu = () => {
	  dropdownList.classList.remove('is-open');
	  dropdownButton.setAttribute('aria-expanded', 'false');
	};
  
	// Toggle menu on button click
	dropdownButton.addEventListener('click', (event) => {
	  event.stopPropagation();
	  const isOpen = dropdownList.classList.contains('is-open');
	  if (isOpen) {
		closeMenu();
	  } else {
		openMenu();
	  }
	});
  
	// Close menu when clicking outside .nav-dropdown
	document.addEventListener('click', (event) => {
	  if (!dropdownWrapper.contains(event.target)) {
		closeMenu();
	  }
	});
  
	// Close menu on Escape key and return focus to the button
	document.addEventListener('keydown', (event) => {
	  if (event.key === 'Escape' && dropdownList.classList.contains('is-open')) {
		closeMenu();
		dropdownButton.focus();
	  }
	});
  
	// Close menu after selecting a dropdown link
	dropdownList.querySelectorAll('a').forEach((link) => {
	  link.addEventListener('click', () => {
		closeMenu();
	  });
	});
  });

const backToTopBtn = document.querySelector('.back-to-top-button');
window.addEventListener('scroll', () => {
if (window.scrollY > 100) {
	backToTopBtn.classList.add('visible');
} else {
	backToTopBtn.classList.remove('visible');
}
});

backToTopBtn.addEventListener('click', () => {
window.scrollTo({ top: 0, behavior: 'smooth' });
});