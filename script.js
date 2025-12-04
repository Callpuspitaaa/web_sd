document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  
  const nama = document.getElementById("nama").value.trim();
  const email = document.getElementById("email").value.trim();
  const pesan = document.getElementById("pesan").value.trim();

  if (!nama || !email || !pesan) {
    alert("Semua kolom harus diisi!");
  } else {
    alert("Pesan berhasil dikirim. Terima kasih, " + nama + "!");
    this.reset();
  }
});