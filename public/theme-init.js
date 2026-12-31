// Dijalankan sebelum halaman tampil supaya tidak berkedip.
// Pilihan pengunjung diutamakan; bila belum memilih, ikut setelan perangkat.
// File eksternal (bukan inline) supaya aman untuk CSP script-src 'self'.
(function () {
  var tema;
  try {
    tema = localStorage.getItem('theme');
  } catch {
    // localStorage diblokir (mode privat, dll.)
  }
  if (tema !== 'light' && tema !== 'dark') {
    tema = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.documentElement.setAttribute('data-theme', tema);
})();
