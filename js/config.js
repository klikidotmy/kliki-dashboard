// KLIKI Marketing Dashboard — konfigurasi
// Tukar ID sheet / target di sini sahaja. Tiada formula KPI dalam UI.
(function (root) {
  const CONFIG = {
    sheets: {
      contentSubmit: '1NxItlmxUlk1P1VECvarYmWUPyYRh9Ltnd6KmDpNDOec',
      reportContent: '1Q9XMBK0qBmZw8BLQT5w0pA3OC7EMFQz_ascdT50dYWI',
    },

    // Tab dalam CONTENT SUBMIT (gid tetap, tak bergantung pada nama tab)
    tabs: {
      tiktok:      { gid: 1028511161, range: 'A1:N2000' },
      facebook:    { gid: 720744037,  range: 'A1:G2000' },
      instagram:   { gid: 1521425497, range: 'A1:G2000' },
      supply:      { gid: 1718034587, range: 'A1:M2000' },
      beforeAfter: { gid: 492157388,  range: 'A1:D2000' },
      customer:    { gid: 1092329235, range: 'A1:E2000' },
      leads:       { gid: 1140900486, range: 'A1:E2000' },
      walkin:      { gid: 1368944537, range: 'A1:E2000' },
    },

    // Tab per-post bulanan dalam REPORT CONTENT DATA. Kunci = 'YYYY-MM'.
    // Bulan baru yang belum ada di sini akan dicari ikut nama tab (lihat monthTabNames).
    monthTabs: {
      '2025-06': 1404785294, '2025-07': 854355235, '2025-08': 425431932,
      '2025-09': 1616211774, '2025-10': 383090373, '2025-11': 1873767867,
      '2025-12': 1106743618, '2026-01': 1534333079, '2026-02': 585300308,
      '2026-03': 187278717,  '2026-04': 1100269545, '2026-05': 927526074,
      '2026-06': 867166240,  '2026-07': 203561696, '2026-08': 935231988,
      '2026-09': 1258728480, '2026-10': 1591275774, '2026-11': 192719563, '2026-12': 53461607,
      '2027-01': 270127001,
    },
    // Calon nama tab untuk bulan yang tiada gid (contoh NOV'26, DIS'26)
    monthTabNames: {
      1: ['JAN'], 2: ['FEB'], 3: ['MAC', 'MAR'], 4: ['APR', 'APRIL'], 5: ['MEI', 'MAY'],
      6: ['JUN'], 7: ['JUL'], 8: ['OGOS', 'OGS', 'AUG'], 9: ['SEPT', 'SEP'],
      10: ['OKT', 'OCT'], 11: ['NOV'], 12: ['DIS', 'DEC'],
    },

    // year = tahun lajur bulan pertama (MAC 2026). Lajur selepas DEC dikira tahun berikutnya (JAN = 2027).
    linktree: { gid: 2026029153, range: 'A1:Z40', year: 2026 },

    outlets: ['KUL', 'AOR', 'SP', 'PDG'],
    // Mulai 2027 Kelang Lama ialah outlet sendiri (outlet Lunas akan dibuka semula, perlu kunci dan target sendiri nanti).
    // Kod dalaman kekal KUL. Nama ikut tahun bulan yang dipapar: setTahun() dipanggil setiap kali render.
    setTahun(y) { this.outletNames.KUL = y >= 2027 ? 'Kelang Lama' : 'Kulim'; },
    outletNames: { KUL: 'Kulim', AOR: 'Alor Setar', SP: 'Sg. Petani', PDG: 'Pendang', HQ: 'HQ', REPOST: 'Repost' },

    // Target rasmi bulanan (dimuktamadkan 5 Okt 2026)
    targets: {
      tiktokViews: 4000000,
      viewsPerPost: 3000000,
      likes: 150000,
      comments: 6000,
      shares: 8000,
      profileViews: 75000,
      newFollowers: 9000,
      netFollowersFloor: -3000,

      totalContent: 50,
      povCustomer: 25,
      strategic: 25,
      strategicType: { Educational: 10, Trend: 5, Review: 5, Promo: 5 },
      strategicSubject: { Buyback: 9, Repair: 8, 'Trade-in': 5, Phone: 3 },

      buckets: { iPhone: 1400000, Android: 400000, Repair: 60000, 'Trade-in / CC': 300000 },

      uniqueLinktree: 7000,
      ctrProfile: 17,
      ctrAction: 80,
      telegram: 1300,
      conversion: 40,

      // Target lead & walk-in 2027 (brief Jan–Dis 2027): [lead, walk-in] setiap outlet. KUL = Kelang Lama.
      // Bulan yang tiada di sini guna leads / walkin dalam `outlet` di bawah.
      leadMonths: {
        '2027-01': { KUL: [995, 382], AOR: [1185, 348], SP: [974, 358], PDG: [257, 108] },
        '2027-02': { KUL: [890, 342], AOR: [1061, 312], SP: [872, 321], PDG: [230, 96] },
        '2027-03': { KUL: [840, 322], AOR: [1000, 294], SP: [822, 303], PDG: [217, 91] },
        '2027-04': { KUL: [1011, 388], AOR: [1204, 354], SP: [990, 364], PDG: [261, 109] },
        '2027-05': { KUL: [1053, 404], AOR: [1254, 368], SP: [1031, 379], PDG: [272, 114] },
        '2027-06': { KUL: [888, 341], AOR: [1058, 311], SP: [869, 320], PDG: [229, 96] },
        '2027-07': { KUL: [722, 277], AOR: [861, 253], SP: [707, 260], PDG: [186, 78] },
        '2027-08': { KUL: [851, 326], AOR: [1014, 298], SP: [833, 307], PDG: [219, 92] },
        '2027-09': { KUL: [827, 317], AOR: [985, 289], SP: [810, 298], PDG: [213, 89] },
        '2027-10': { KUL: [887, 340], AOR: [1057, 310], SP: [869, 320], PDG: [229, 96] },
        '2027-11': { KUL: [1012, 388], AOR: [1205, 354], SP: [991, 365], PDG: [261, 109] },
        '2027-12': { KUL: [1162, 446], AOR: [1384, 406], SP: [1138, 419], PDG: [300, 126] },
      },

      outlet: {
        KUL: { rawPhone: 4, rawRepair: 2, customer: 52, beforeAfter: 26, leads: 780, walkin: 360, wa: 1500, location: 300 },
        AOR: { rawPhone: 4, rawRepair: 2, customer: 52, beforeAfter: 26, leads: 780, walkin: 360, wa: 1500, location: 300 },
        SP:  { rawPhone: 4, rawRepair: 2, customer: 52, beforeAfter: 26, leads: 780, walkin: 360, wa: 1500, location: 300 },
        PDG: { rawPhone: 4, rawRepair: null, customer: 52, beforeAfter: null, leads: 150, walkin: 50, wa: 1500, location: 300 },
      },
    },

    tiers: [
      { name: 'Diamond', min: 1000000 },
      { name: 'Gold', min: 300000 },
      { name: 'Silver', min: 100000 },
      { name: 'Bronze', min: 0 },
    ],
  };
  root.KLIKI_CONFIG = CONFIG;
  if (typeof module !== 'undefined') module.exports = CONFIG;
})(typeof window !== 'undefined' ? window : globalThis);
