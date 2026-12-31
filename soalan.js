// ============================================================
//  MISI FAKTA RIANG — soalan bulan ini
//  Tukar fail INI SAHAJA setiap bulan.
//  jenis: "bs" (Betul/Salah) atau "ab" (pilihan A/B)
//  jawapan: untuk "bs" -> true (Betul) / false (Salah)
//           untuk "ab" -> 0 (pilihan pertama) / 1 (pilihan kedua)
//  video: pautan YouTube video berkaitan (contoh https://youtu.be/xxxx)
// ============================================================
const MISI = {
  bulan: "DISEMBER 2026",
  channel: "https://www.youtube.com/@FaktaRiangTV",
  soalan: [
    {
      jenis: "ab",
      teks: "Hujan meteor Geminid datang dari serpihan...?",
      pilihan: ["Sebuah komet", "Asteroid 3200 Phaethon"],
      jawapan: 1,
      fakta: "Kebanyakan hujan meteor datang dari komet, tapi Geminid datang dari asteroid! Waktu puncak, boleh nampak sampai 150 meteor sejam.",
      video: "https://youtu.be/pEzBlw4qE1Y"
    },
    {
      jenis: "bs",
      teks: "Kalau kau cabut 1 uban, 2 uban baru akan tumbuh.",
      jawapan: false,
      fakta: "Satu liang rambut cuma boleh tumbuhkan 1 helai rambut. Jadi uban tak akan jadi berganda!",
      video: "https://youtu.be/uVho8MbLwdw"
    },
    {
      jenis: "ab",
      teks: "Kod QR mula-mula dicipta untuk apa?",
      pilihan: ["Jejak alat ganti kereta", "Bayar makanan di kedai"],
      jawapan: 0,
      fakta: "Syarikat Jepun, Denso, cipta kod QR pada 1994 untuk jejak alat ganti kereta di kilang!",
      video: "https://youtu.be/LFItkxpd4IM"
    },
    {
      jenis: "bs",
      teks: "Hujan monsun di Pantai Timur dibawa oleh udara sejuk dari Siberia.",
      jawapan: true,
      fakta: "Udara sejuk dari Siberia lalu atas Laut China Selatan, sedut wap air, lalu jadi hujan lebat di Kelantan, Terengganu dan Pahang!",
      video: "https://youtu.be/CgJ1fLKGgGQ"
    },
    {
      jenis: "ab",
      teks: "Penguin chinstrap tidur sekejap-sekejap. Berapa lama setiap kali?",
      pilihan: ["Lebih kurang 4 minit", "Lebih kurang 4 saat"],
      jawapan: 1,
      fakta: "Cuma 4 saat setiap kali, tapi lebih 10,000 kali sehari! Kalau dicampur, jadi lebih 11 jam tidur.",
      video: "https://youtu.be/tc3gVTvJoQw"
    },
    {
      jenis: "bs",
      teks: "Kalau bersin dengan mata terbuka, biji mata boleh tercabut.",
      jawapan: false,
      fakta: "Otot-otot di sekeliling mata pegang mata kita dengan kuat. Bersin tak akan buat mata tercabut!",
      video: "https://youtu.be/x3qqsQ2RIBw"
    },
    {
      jenis: "ab",
      teks: "Perkataan 'ringgit' asalnya bermaksud...?",
      pilihan: ["Bergerigi", "Berkilat"],
      jawapan: 0,
      fakta: "Duit syiling perak Sepanyol dulu ada tepi yang bergerigi, jadi orang Melayu panggil ia 'ringgit'!",
      video: "https://youtu.be/djaP6hLSs98"
    },
    {
      jenis: "bs",
      teks: "Kebanyakan gas dalam kentut sebenarnya tak berbau.",
      jawapan: true,
      fakta: "Kebanyakannya gas tak berbau macam karbon dioksida, hidrogen dan metana. Gas busuk cuma sikit sangat!",
      video: "https://youtu.be/SfLxH7ioXHk"
    },
    {
      jenis: "ab",
      teks: "Sebelum KLCC dibina, tanah itu dulu ialah...?",
      pilihan: ["Padang lumba kuda", "Lombong bijih timah"],
      jawapan: 0,
      fakta: "Dulu ia tapak Kelab Lumba Kuda Selangor. Kelab itu kemudian berpindah ke Serdang.",
      video: "https://youtu.be/_-SoAUfxCT0"
    },
    {
      jenis: "bs",
      teks: "Perkataan 'déjà vu' datang dari bahasa Jepun.",
      jawapan: false,
      fakta: "Déjà vu ialah bahasa Perancis. Maksudnya 'sudah dilihat'!",
      video: "https://youtu.be/bOE5kjxL330"
    },
    {
      jenis: "ab",
      teks: "Di garisan khatulistiwa, Bumi berpusing selaju lebih kurang...?",
      pilihan: ["167 km/j", "1,670 km/j"],
      jawapan: 1,
      fakta: "Lebih laju dari kapal terbang! Kita tak rasa sebab kita semua bergerak sama-sama dengan Bumi.",
      video: "https://youtu.be/1TONwWdQ0E4"
    },
    {
      jenis: "bs",
      teks: "Dalam banyak syarikat penerbangan, kapten dan co-pilot tak makan menu yang sama.",
      jawapan: true,
      fakta: "Kalau satu makanan rosak, sekurang-kurangnya seorang juruterbang masih sihat untuk bawa kapal terbang!",
      video: "https://youtu.be/HNWYh5vhuzY"
    },
    {
      jenis: "ab",
      teks: "Juliane, 17 tahun, sesat 11 hari di hutan Amazon. Apa yang dia ikut untuk keluar?",
      pilihan: ["Bintang di langit", "Aliran anak sungai"],
      jawapan: 1,
      fakta: "Dia ikut anak sungai sampai ke sungai besar, lalu jumpa kem pembalak yang tolong dia!",
      video: "https://youtu.be/vKRRTAKjY4Q"
    },
    {
      jenis: "bs",
      teks: "Malaysia ada duit kertas RM600 yang diiktiraf paling besar di dunia.",
      jawapan: true,
      fakta: "Saiznya 22 cm x 37 cm, lebih besar dari kertas A4! Guinness World Records iktiraf pada 2017.",
      video: "https://youtu.be/djaP6hLSs98"
    },
    {
      jenis: "bs",
      teks: "Nama 'Saga' dipilih daripada pertandingan yang terima lebih 100,000 penyertaan.",
      jawapan: true,
      fakta: "Pemenangnya, Staf Sarjan Ismail Jaafar dari Pulau Pinang, dapat sebuah Proton Saga sebagai hadiah!",
      video: "https://youtu.be/gdAT-r2RiBg"
    }
  ]
};
