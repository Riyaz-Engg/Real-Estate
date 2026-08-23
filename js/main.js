// js/main.js

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('show');
      const isExpanded = navLinks.classList.contains('show');
      mobileMenuBtn.setAttribute('aria-expanded', isExpanded);
    });
  }

  // Sticky Header on Scroll
  const header = document.querySelector('.site-header');
  
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // Set active nav link based on current URL
  const currentPath = window.location.pathname;
  const navItems = document.querySelectorAll('.nav-links a');
  
  navItems.forEach(item => {
    if (item.getAttribute('href') !== '/' && currentPath.includes(item.getAttribute('href'))) {
      item.classList.add('active');
    } else if (currentPath === '/' && item.getAttribute('href') === 'index.html') {
      item.classList.add('active');
    }
  });

  // Basic Form Validation (Enquiry Form)
  const forms = document.querySelectorAll('.enquiry-form');
  
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = Array.from(form.querySelectorAll('input, select, textarea'))
        .filter(field => field.value.trim())
        .map(field => {
          const label = field.id
            ? form.querySelector(`label[for="${field.id}"]`)
            : field.closest('.form-group')?.querySelector('label');
          const fieldName = label?.textContent.trim() || field.placeholder || field.name || 'Enquiry';

          return `${fieldName}: ${field.value.trim()}`;
        });

      const message = `New enquiry from Shri Satyam Property Brokers:\n\n${formData.join('\n')}`;
      const whatsappUrl = `https://wa.me/918347066085?text=${encodeURIComponent(message)}`;

      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      form.reset();
    });
  });

  // Property listing filters
  const propertyFilterForm = document.querySelector('.property-filter-form');

  if (propertyFilterForm) {
    const statusFilter = propertyFilterForm.querySelector('#property-status');
    const typeFilter = propertyFilterForm.querySelector('#property-type');
    const locationFilter = propertyFilterForm.querySelector('#property-location');
    const propertyCards = document.querySelectorAll('.property-card');
    const normalizeText = value => value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

    const filterProperties = () => {
      const status = statusFilter.value;
      const type = typeFilter.value;
      const location = normalizeText(locationFilter.value);

      propertyCards.forEach(card => {
        const matchesStatus = status === 'any' || card.dataset.status === status;
        const matchesType = type === 'any' || card.dataset.type === type;
        const cardLocation = normalizeText(card.querySelector('.property-location').textContent);
        const matchesLocation = !location || cardLocation.includes(location);

        card.hidden = !(matchesStatus && matchesType && matchesLocation);
      });
    };

    propertyFilterForm.addEventListener('submit', event => {
      event.preventDefault();
      filterProperties();
    });

    locationFilter.addEventListener('input', filterProperties);
    statusFilter.addEventListener('change', filterProperties);
    typeFilter.addEventListener('change', filterProperties);
  }
});
