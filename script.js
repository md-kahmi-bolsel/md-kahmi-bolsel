document.addEventListener('DOMContentLoaded', () => {
  const daftarAnggota = document.getElementById('daftarAnggota');
  const form = document.getElementById('formDaftar');
  const input = document.getElementById('namaAnggota');
  const galeriList = document.getElementById('galeriList');

  const dataAnggota = JSON.parse(localStorage.getItem('anggota')) || [];
  const dataGaleri = JSON.parse(localStorage.getItem('galeri')) || [
    'https://via.placeholder.com/200x150?text=Kegiatan+1',
    'https://via.placeholder.com/200x150?text=Kegiatan+2',
    'https://via.placeholder.com/200x150?text=Kegiatan+3'
  ];

  const renderAnggota = () => {
    daftarAnggota.innerHTML = dataAnggota.map(n => `<li>${n}</li>`).join('');
  };

  const renderGaleri = () => {
    galeriList.innerHTML = dataGaleri.map(g => `<img src='${g}' alt='Kegiatan'/>`).join('');
  };

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (input.value.trim()) {
      dataAnggota.push(input.value.trim());
      localStorage.setItem('anggota', JSON.stringify(dataAnggota));
      input.value = '';
      renderAnggota();
    }
  });

  renderAnggota();
  renderGaleri();
});
