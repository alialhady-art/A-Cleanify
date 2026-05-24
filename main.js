let links = document.querySelectorAll('.links li a');
let toggleMenu = document.querySelectorAll('.toggle-menu span');
links.forEach(ele => {

  ele.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(e.target.dataset.section).scrollIntoView({
      behavior: 'smooth'
    });

  })

})

// Click On Toggle toggle-menu
document.querySelector('.toggle-menu').onclick = function () {
  this.classList.toggle('open');
  toggleMenu[0].classList.toggle('child-1');
  toggleMenu[1].classList.toggle('child-2');
  toggleMenu[2].classList.toggle('child-3');

  // Toggle Class Fa-spin For Rotation On Self
  document.querySelector('.links').classList.toggle('links-open-media');

};

// swiper
const swiper = new Swiper('.swiper', {
  effect: 'slide',
  loop: true,
  pagination: {
    el: 'swiper-pagination',
    clickable: true,
  },

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',

  }

});

function toggleServices() {
  const hiddenCards = document.querySelectorAll('.service-card.hidden');
  const toggleButton = document.getElementById('toggleServicesButton');

  hiddenCards.forEach(card => {
    card.style.display = card.style.display === 'none' ? 'block' : 'none';
  });

  if (toggleButton.innerText === 'Mehr anzeigen') {
    toggleButton.innerText = 'Weniger anzeigen';
  } else {
    toggleButton.innerText = 'Mehr anzeigen';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const hiddenCards = document.querySelectorAll('.service-card.hidden');
  hiddenCards.forEach(card => card.style.display = 'none');
});

document.querySelector('.form-contact').onsubmit = function (e) {
  let userName = false;
  let userEmail = false;
  if (document.querySelector('.user-name').value !== '') {
    userName = true;

  } else {
    document.querySelector('.label-user-name').innerHTML = 'please enter your name';
  }
  if (document.querySelector('.user-email').value !== '') {
    userEmail = true;
  } else {
    document.querySelector('.label-user-email').innerHTML = 'please enter your email';
  }
  if (userName === false || userEmail === false) {
    e.preventDefault()
  }

}

document.querySelectorAll('a[data-section]').forEach(anchor => {
  anchor.addEventListener('click', function (event) {
    event.preventDefault();
    const targetSection = document.querySelector(this.getAttribute('data-section'));
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
