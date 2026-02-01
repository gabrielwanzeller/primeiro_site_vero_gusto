const faqs = document.querySelectorAll('.faq-item');

faqs.forEach(item => {
const question = item.querySelector('.faq-question');

    question.addEventListener('click', () => {
    faqs.forEach(faq => {
        if (faq !== item) faq.classList.remove('active');
    });

    item.classList.toggle('active');
    });
});




const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('header-navBar-ul');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');

  // alterna o ícone (menu ↔ close)
    const icon = menuToggle.querySelector('.material-symbols-outlined');
    icon.textContent = navMenu.classList.contains('active') ? 'close' : 'menu';
});






const track = document.querySelector('.carousel-track');
const images = document.querySelectorAll('.carousel-img');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');

// Cria o container das bolinhas
const dotsContainer = document.createElement('div');
dotsContainer.classList.add('carousel-dots');
images.forEach((_, i) => {
  const dot = document.createElement('span');
  dot.classList.add('dot');
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => {
    index = i;
    updateCarousel();
  });
  dotsContainer.appendChild(dot);
});
track.parentElement.appendChild(dotsContainer);

function updateDots() {
  const dots = document.querySelectorAll('.dot');
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
}

// Atualize o updateCarousel
function updateCarousel() {
  const imgWidth = images[0].clientWidth;
  track.style.transform = `translateX(-${index * imgWidth}px)`;
  updateDots();
}

window.addEventListener('resize', updateCarousel);

let index = 0;

next.addEventListener('click', () => {
  index = (index + 1) % images.length;
  updateCarousel();
});

prev.addEventListener('click', () => {
  index = (index - 1 + images.length) % images.length;
  updateCarousel();
});






let startX = 0;
let endX = 0;

track.addEventListener("touchstart", startDrag);
track.addEventListener("touchmove", moveDrag);
track.addEventListener("touchend", endDrag);

track.addEventListener("mousedown", startDrag);
track.addEventListener("mousemove", moveDrag);
track.addEventListener("mouseup", endDrag);

function startDrag(e) {
  startX = e.type.includes("mouse") ? e.pageX : e.touches[0].pageX;
}

function moveDrag(e) {
  if (startX === 0) return;
  endX = e.type.includes("mouse") ? e.pageX : e.touches[0].pageX;
}

function endDrag() {
  if (startX === 0 || endX === 0) {
    startX = 0;
    endX = 0;
    return;
  }

  const diff = startX - endX;

  if (diff > 50) {
    // arrastou para a esquerda → próxima imagem
    index = (index + 1) % images.length;
  } else if (diff < -50) {
    // arrastou para a direita → imagem anterior
    index = (index - 1 + images.length) % images.length;
  }

  updateCarousel();

  // resetar valores
  startX = 0;
  endX = 0;
}


//: Link Wpp

const whatsappNumber = "5561984494617";
const message = "Olá! Vim pelo site da Vero Gusto e quero consultar disponibilidade para meu evento";

const whatsappBtns = document.querySelectorAll(".cta-btn");

whatsappBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const encodedMessage = encodeURIComponent(message);
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    window.open(whatsappLink, "_blank");
  });
});