const menuToggle = document.querySelector('.menu-toggle');
const mainNavigation = document.querySelector('.site-nav');

if (menuToggle && mainNavigation) {
  const closeMenu = () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open main navigation');
    mainNavigation.classList.remove('is-open');
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';

    if (isOpen) {
      closeMenu();
    } else {
      menuToggle.setAttribute('aria-expanded', 'true');
      menuToggle.setAttribute('aria-label', 'Close main navigation');
      mainNavigation.classList.add('is-open');
    }
  });

  mainNavigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuToggle.focus();
    }
  });
}

const buttons = document.querySelectorAll(".filterable .filters button");
const cards = document.querySelectorAll(".filterable .card");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.category;

    buttons.forEach((filterButton) => {
      filterButton.setAttribute("aria-pressed", String(filterButton === button));
    });

    cards.forEach((card) => {
      const cardCategory = card.dataset.category;
      const showCard = selectedCategory === "all" || selectedCategory === cardCategory;

      card.style.display = showCard ? "" : "none";
    });
  });
});




