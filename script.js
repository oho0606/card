const toast = document.getElementById('toast');
const secretItems = document.querySelectorAll('.contact-item.secret');
const card = document.getElementById('card');

let toastTimer = null;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2200);
}

secretItems.forEach((item) => {
  item.addEventListener('click', () => {
    showToast('🔒 비밀입니다');
  });
});

card.addEventListener('mousemove', (e) => {
  const rect = card.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width - 0.5;
  const y = (e.clientY - rect.top) / rect.height - 0.5;

  card.style.transform = `
    perspective(800px)
    rotateY(${x * 8}deg)
    rotateX(${-y * 8}deg)
    translateY(-4px)
  `;
});

card.addEventListener('mouseleave', () => {
  card.style.transform = '';
});
