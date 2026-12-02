
const menuButton = document.getElementById('menu-toggle');
const navigation = document.getElementById('nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Tutup menu' : 'Buka menu');
  });

  navigation.addEventListener('click', event => {
    if (event.target.closest('a')) {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    }
  });
}

const routeOptions = [...document.querySelectorAll('.route-option')];

if (routeOptions.length) {
  const selectedPrice = document.getElementById('selected-price');
  const bookingLink = document.getElementById('selected-book');
  const routeLabel = document.getElementById('selected-route-label');

  routeOptions.forEach(option => option.addEventListener('click', () => {
    routeOptions.forEach(item => item.setAttribute('aria-pressed', String(item === option)));
    selectedPrice.textContent = option.dataset.price;
    routeLabel.replaceChildren(document.createTextNode(option.dataset.route));
    bookingLink.href = `https://wa.me/6285185912704?text=${encodeURIComponent(`Halo Bandung Tour Guide, saya ingin bertanya tentang paket ${option.dataset.route}.`)}`;
  }));
}

const inquiryForm = document.getElementById('inquiry-form');

if (inquiryForm) {
  inquiryForm.addEventListener('submit', event => {
    event.preventDefault();

    if (!inquiryForm.reportValidity()) return;

    const form = new FormData(inquiryForm);
    const message = [
      `Halo Bandung Tour Guide, saya ${form.get('name')}.`,
      `Saya tertarik dengan ${form.get('service')}.`,
      `Tanggal perjalanan: ${form.get('date') || 'belum ditentukan'}.`,
      `Jumlah peserta: ${form.get('guests') || 'belum ditentukan'}.`,
      `Catatan: ${form.get('notes') || '-'}`,
    ].join('\n');

    window.open(`https://wa.me/6285185912704?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  });
}
