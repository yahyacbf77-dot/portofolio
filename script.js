const root = document.documentElement;

// Pakai pilihan yang tersimpan sebelum halaman tampil
if (localStorage.getItem('tema') === 'gelap') root.classList.add('dark');

function gantiTema() {
  const gelap = root.classList.toggle('dark');
  localStorage.setItem('tema', gelap ? 'gelap' : 'terang');
}
