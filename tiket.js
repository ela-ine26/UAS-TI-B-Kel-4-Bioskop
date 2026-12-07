const FILMS = {
  film1: {
    title: 'Avengers: Doomsday',
    studio: 'Premiere',
    price: 200000
  },
  film2: {
    title: 'The Hunger Games: Sunrise on the Reaping',
    studio: 'Studio 1',
    price: 150000
  },
  film3: {
    title: 'Your Name - Kimi no Na wa',
    studio: 'Studio 2',
    price: 100000
  }
};

const ROWS = ['A', 'B', 'C', 'D'];
const COLS = [1, 2, 3, 4, 5];
const DEFAULT_OCCUPIED = ['D1', 'D2', 'D3', 'D4', 'D5'];

let selectedSeats = [];
let discountRate = 0;

const filmSelect = document.getElementById('filmSelect');
const dateSelect = document.getElementById('dateSelect');
const timeSelect = document.getElementById('timeSelect');
const screenLabel = document.getElementById('screenLabel');
const seatGrid = document.getElementById('seatGrid');

const sumFilm = document.getElementById('sumFilm');
const sumStudio = document.getElementById('sumStudio');
const sumSchedule = document.getElementById('sumSchedule');
const sumSeats = document.getElementById('sumSeats');
const sumPrice = document.getElementById('sumPrice');
const sumSubtotal = document.getElementById('sumSubtotal');
const sumDiscount = document.getElementById('sumDiscount');
const sumTotal = document.getElementById('sumTotal');

const promoInput = document.getElementById('promoInput');
const applyPromoBtn = document.getElementById('applyPromoBtn');
const promoMsg = document.getElementById('promoMsg');
const bookingForm = document.getElementById('bookingForm');
const eticketList = document.getElementById('eticketList');

function formatRupiah(angka) {
  return 'Rp' + angka.toLocaleString('id-ID');
}

function getTickets() {
  return JSON.parse(localStorage.getItem('absoluteCinemaTickets') || '[]');
}

function saveTickets(list) {
  localStorage.setItem('absoluteCinemaTickets', JSON.stringify(list));
}

function getOccupiedSeats() {
  const tickets = getTickets();
  const booked = tickets
    .filter(
      (t) =>
        t.filmId === filmSelect.value &&
        t.date === dateSelect.value &&
        t.time === timeSelect.value
    )
    .flatMap((t) => t.seats);

  return [...new Set([...DEFAULT_OCCUPIED, ...booked])];
}

function renderSeats() {
  seatGrid.innerHTML = '';
  const occupied = getOccupiedSeats();

  ROWS.forEach((row) => {
    COLS.forEach((col) => {
      const code = `${row}${col}`;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = code;
      btn.className = 'seat';

      if (occupied.includes(code)) {
        btn.classList.add('occupied');
        btn.disabled = true;
      } else {
        if (selectedSeats.includes(code)) {
          btn.classList.add('selected');
        }
        btn.addEventListener('click', () => toggleSeat(code));
      }

      seatGrid.appendChild(btn);
    });
  });
}

function toggleSeat(code) {
  if (selectedSeats.includes(code)) {
    selectedSeats = selectedSeats.filter((s) => s !== code);
  } else {
    selectedSeats.push(code);
  }
  renderSeats();
  updateSummary();
}

function updateSummary() {
  const film = FILMS[filmSelect.value] || FILMS.film1;
  const subtotal = selectedSeats.length * film.price;
  const discount = Math.round(subtotal * discountRate);
  const total = subtotal - discount;

  screenLabel.textContent = `LAYAR ${film.studio.toUpperCase()}`;
  sumFilm.textContent = film.title;
  sumStudio.textContent = film.studio;
  sumSchedule.textContent = `${dateSelect.value} • ${timeSelect.value}`;
  sumSeats.textContent = selectedSeats.length ? selectedSeats.join(', ') : 'Belum dipilih';
  sumPrice.textContent = formatRupiah(film.price);
  sumSubtotal.textContent = formatRupiah(subtotal);
  sumDiscount.textContent = discount > 0 ? `- ${formatRupiah(discount)}` : 'Rp0';
  sumTotal.textContent = formatRupiah(total);
}

function renderTickets() {
  const tickets = getTickets();
  if (tickets.length === 0) {
    eticketList.innerHTML = '<p class="muted">Belum ada E-Ticket yang dipesan. Jangan ngibul.</p>';
    return;
  }

  eticketList.innerHTML = tickets
    .map(
      (t, idx) => `
      <div class="eticket-card">
        <h3>${t.filmTitle}</h3>
        <p><strong>Kode Booking:</strong> ${t.code}</p>
        <p><strong>Pemesan:</strong> ${t.name} (${t.phone})</p>
        <p><strong>Jadwal:</strong> ${t.date} • ${t.time}</p>
        <p><strong>Studio &amp; Kursi:</strong> ${t.studio} — <strong>${t.seats.join(', ')}</strong></p>
        <p><strong>Total Bayar:</strong> ${formatRupiah(t.total)}</p>
        <button type="button" class="btn-danger" onclick="cancelTicket(${idx})">Batalin Tiket</button>
      </div>
    `
    )
    .join('');
}

window.cancelTicket = function (index) {
  const yakin = confirm('Kalau kamu batalin tiket ini, gak akan direfund. Yakin batal?');
  if (!yakin) return;

  const tickets = getTickets();
  tickets.splice(index, 1);
  saveTickets(tickets);
  renderSeats();
  renderTickets();
};

applyPromoBtn.addEventListener('click', () => {
  const code = promoInput.value.trim().toUpperCase();
  if (code === 'ABSOLUT' || code === 'ABSOLUTE CINEMA') {
    discountRate = 0.2;
    promoMsg.textContent = 'Yes! Kode promo aktif! Nikmatin diskon 20%.';
    promoMsg.style.color = '#2a6587';
  } else {
    discountRate = 0;
    promoMsg.textContent = 'Yah! Kode promo gak valid. Coba gunakan kode: ABSOLUT';
    promoMsg.style.color = '#8f2424';
  }
  updateSummary();
});

[filmSelect, dateSelect, timeSelect].forEach((el) => {
  el.addEventListener('change', () => {
    selectedSeats = [];
    renderSeats();
    updateSummary();
  });
});

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (selectedSeats.length === 0) {
    alert('Pilih kursi dulu, kocak!');
    return;
  }

  const phoneVal = document.getElementById('buyerPhone').value.trim();
  if (!/^[0-9]{10,15}$/.test(phoneVal)) {
    alert('Nomor WhatsApp wajib diisi yang bener!');
    return;
  }

  const film = FILMS[filmSelect.value];
  const subtotal = selectedSeats.length * film.price;
  const total = subtotal - Math.round(subtotal * discountRate);

  const newTicket = {
    code: 'ABS-' + Math.floor(100000 + Math.random() * 900000),
    filmId: filmSelect.value,
    filmTitle: film.title,
    studio: film.studio,
    date: dateSelect.value,
    time: timeSelect.value,
    seats: [...selectedSeats],
    name: document.getElementById('buyerName').value.trim(),
    phone: phoneVal,
    total
  };

  const tickets = getTickets();
  tickets.unshift(newTicket);
  saveTickets(tickets);

  selectedSeats = [];
  bookingForm.reset();
  renderSeats();
  updateSummary();
  renderTickets();
  alert('Berhasil! E-Ticket kamu sudah dibuat dan tersimpan di bawah.');
});


const urlParams = new URLSearchParams(window.location.search);
const preselectedFilm = urlParams.get('film');
if (preselectedFilm && FILMS[preselectedFilm]) {
  filmSelect.value = preselectedFilm;
}

renderSeats();
updateSummary();
renderTickets();