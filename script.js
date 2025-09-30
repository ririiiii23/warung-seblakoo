function pesanWA() {
  const nomor = "6281234567890"; // Ganti dengan nomor kamu
  const pesan = "Halo Warung Seblak! Saya mau pesan seblak.";
  const url = `https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`;
  window.open(url, '_blank');
}
