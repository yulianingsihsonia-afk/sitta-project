
// Data akun untuk login
const dataAkun = [
  { email: "admin@ut.ac.id", password: "admin123", nama: "Admin SITTA" },
  { email: "utd.jakarta@ut.ac.id", password: "jakarta123", nama: "UT Daerah Jakarta" },
  { email: "utd.bandung@ut.ac.id", password: "bandung123", nama: "UT Daerah Bandung" },
];

// Data Bahan Ajar
const dataBahanAjar = [
  {
    kodeLokasi: "OTMP01",
    kodeBarang: "SKOM4101",
    namaBarang: "Pengantar Ilmu Komunikasi",
    jenisBarang: "BMP",
    edisi: 3,
    stok: 548,
    penulis: "Nunung Prajarto",
    cover: "assets/pengantar_komunikasi.jpg"
  },
  {
    kodeLokasi: "OTMP01",
    kodeBarang: "EKMA4213",
    namaBarang: "Manajemen Keuangan",
    jenisBarang: "BMP",
    edisi: 3,
    stok: 320,
    penulis: "Suad Husnan",
    cover: "assets/manajemen_keuangan.jpg"
  },
  {
    kodeLokasi: "OTMP02",
    kodeBarang: "BIOL4223",
    namaBarang: "Mikrobiologi",
    jenisBarang: "BMP",
    edisi: 3,
    stok: 412,
    penulis: "Lestanto Unggul Widodo",
    cover: "assets/mikrobiologi.jpg"
  },
  {
    kodeLokasi: "OTMP02",
    kodeBarang: "ADPU4334",
    namaBarang: "Kepemimpinan",
    jenisBarang: "BMP",
    edisi: 2,
    stok: 275,
    penulis: "Enceng, dkk",
    cover: "assets/kepemimpinan.jpg"
  },

];

// Data Tracking Pengiriman
const dataTracking = [
  {
    noDO: "DO2021031001",
    billing: "18503984974",
    namaMahasiswa: "ROIKA HEPRIDA SITIO",
    nim: "18503984974",
    asal: "TANGERANGSELATAN",
    tujuan: "PEMATANGSIANTAR",
    alamat: "JALAN DANAU LAUT TAWAR 33 KELURAHAN",
    tanggalKirim: "2021-03-10",
    ekspedisi: "POS Indonesia",
    jenisPaket: "Paket Kilat",
    totalPembayaran: 85000,
    status: "Terkirim",
    riwayat: [
      { status: "Selesai antar di PEMATANGSIANTAR\nDiterima oleh Roika", tanggal: "2021-03-20", waktu: "13:34:59" },
      { status: "Proses antar di PEMATANGSIANTAR", tanggal: "2021-03-20", waktu: "09:05:06" },
      { status: "Diteruskan ke Kantor Antaran PEMATANGSIANTAR", tanggal: "2021-03-20", waktu: "09:05:06" },
      { status: "Tiba di Hub SPP MEDAN", tanggal: "2021-03-18", waktu: "23:09:42" },
      { status: "Diteruskan ke Hub SPP MEDAN", tanggal: "2021-03-18", waktu: "23:09:36" },
      { status: "Diteruskan ke Kantor Antaran Lubukpakam", tanggal: "2021-03-18", waktu: "14:08:11" },
      { status: "Tiba di Hub TANGERANGSELATAN", tanggal: "2021-03-18", waktu: "10:17:02" },
      { status: "Penerimaan di loket : TANGERANGSELATAN\nPengirim: UNIVERSITAS TERBUKA", tanggal: "2021-03-10", waktu: "15:58:02" },
    ]
  },
  {
    noDO: "DO2021031002",
    billing: "19201345678",
    namaMahasiswa: "BUDI SANTOSO",
    nim: "19201345678",
    asal: "JAKARTA PUSAT",
    tujuan: "SURABAYA",
    alamat: "JL. RAYA DARMO NO. 12",
    tanggalKirim: "2021-03-12",
    ekspedisi: "JNE",
    jenisPaket: "Paket Reguler",
    totalPembayaran: 65000,
    status: "Dalam Perjalanan",
    riwayat: [
      { status: "Tiba di Hub Surabaya", tanggal: "2021-03-14", waktu: "08:22:10" },
      { status: "Berangkat dari Hub Semarang", tanggal: "2021-03-13", waktu: "21:15:00" },
      { status: "Tiba di Hub Semarang", tanggal: "2021-03-13", waktu: "14:30:00" },
      { status: "Paket diterima di loket JAKARTA PUSAT\nPengirim: UNIVERSITAS TERBUKA", tanggal: "2021-03-12", waktu: "10:00:00" },
    ]
  },
  {
    noDO: "DO2021031003",
    billing: "20345678901",
    namaMahasiswa: "SITI RAHAYU",
    nim: "20345678901",
    asal: "BANDUNG",
    tujuan: "MAKASSAR",
    alamat: "JL. PENGHIBUR NO. 5",
    tanggalKirim: "2021-03-15",
    ekspedisi: "TIKI",
    jenisPaket: "Paket ONS",
    totalPembayaran: 120000,
    status: "Diproses",
    riwayat: [
      { status: "Paket sedang diproses di gudang BANDUNG", tanggal: "2021-03-15", waktu: "09:00:00" },
      { status: "Paket diterima di loket BANDUNG\nPengirim: UNIVERSITAS TERBUKA", tanggal: "2021-03-15", waktu: "08:30:00" },
    ]
  },
];

// Data Histori Transaksi
const dataHistoriTransaksi = [
  { tanggal: "2021-03-10", noDO: "DO2021031001", namaMahasiswa: "ROIKA HEPRIDA SITIO", tujuan: "PEMATANGSIANTAR", jumlahItem: 3, total: 85000, status: "Terkirim" },
  { tanggal: "2021-03-12", noDO: "DO2021031002", namaMahasiswa: "BUDI SANTOSO", tujuan: "SURABAYA", jumlahItem: 5, total: 65000, status: "Dalam Perjalanan" },
  { tanggal: "2021-03-15", noDO: "DO2021031003", namaMahasiswa: "SITI RAHAYU", tujuan: "MAKASSAR", jumlahItem: 2, total: 120000, status: "Diproses" },
  { tanggal: "2021-03-01", noDO: "DO2021030101", namaMahasiswa: "AHMAD FAUZI", tujuan: "MEDAN", jumlahItem: 4, total: 95000, status: "Terkirim" },
  { tanggal: "2021-02-25", noDO: "DO2021022501", namaMahasiswa: "DEWI LESTARI", tujuan: "YOGYAKARTA", jumlahItem: 6, total: 78000, status: "Terkirim" },
  { tanggal: "2021-02-20", noDO: "DO2021022001", namaMahasiswa: "RUDI HERMAWAN", tujuan: "PALEMBANG", jumlahItem: 3, total: 55000, status: "Terkirim" },
];

// Data Monitoring Progress DO
const dataMonitoringDO = [
  { noDO: "DO2021031001", tanggal: "2021-03-10", totalItem: 3, terkirim: 3, progres: 100, status: "Selesai" },
  { noDO: "DO2021031002", tanggal: "2021-03-12", totalItem: 5, terkirim: 2, progres: 40, status: "Proses" },
  { noDO: "DO2021031003", tanggal: "2021-03-15", totalItem: 2, terkirim: 0, progres: 5, status: "Pending" },
  { noDO: "DO2021030101", tanggal: "2021-03-01", totalItem: 4, terkirim: 4, progres: 100, status: "Selesai" },
  { noDO: "DO2021022501", tanggal: "2021-02-25", totalItem: 6, terkirim: 6, progres: 100, status: "Selesai" },
];

// Data Rekap Bahan Ajar per Bulan
const dataRekapBahanAjar = [
  { bulan: "Januari 2021", totalDO: 45, totalItem: 230, totalTerkirim: 225, persentase: 97.8 },
  { bulan: "Februari 2021", totalDO: 52, totalItem: 315, totalTerkirim: 308, persentase: 97.8 },
  { bulan: "Maret 2021", totalDO: 38, totalItem: 195, totalTerkirim: 180, persentase: 92.3 },
];
