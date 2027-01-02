// NASKAH. Semua kalimat di game ada di sini, jadi bisa diubah tanpa menyentuh kode lain.
//
// [ASLI]   = kutipan persis dari timeline atau foto chat (kadang dipotong supaya muat).
// [FAKTA]  = kejadiannya asli, kalimatnya disusun ulang.
// [KARANG] = isian sementara. Ini yang masih perlu kamu ganti atau setujui.
//
// Format dialog: [siapa, kalimat, ekspresi]
//   siapa    : 'aku' | 'dia' | 'teman' | 'bayang' | '' (narasi)
//   ekspresi : 'netral' | 'senyum' | 'sedih' | 'pejam' | 'kaget'
// Satu kalimat maksimal 3 baris di layar.
'use strict';

const CERITA = {
  // Ganti nama yang tampil di sini. Orang lain sengaja tidak disebut namanya.
  nama: { aku: 'Riki', dia: 'Dia', teman: 'Teman', bayang: '???' },

  // Tiga hal yang diejek: badan, muka, rambut. Urutannya dipakai cermin di bab 8. [ASLI]
  kata: ['short torso', 'literally beast', 'ga suka rambutnya'],

  judul: ['Catatan Harian', 'Tujuh Setengah Menit', 'Setahun Setengah', 'GELEX', 'Love Epiphany', 'May I?', 'Kaca Besar', 'A Tragedy', 'Yang Tertinggal di Kepala', 'Empat Jam', 'Tenang Sebentar', 'Tarik Ulur', 'Kalau Waktu Bisa Diulang', 'Sekali Lagi', 'Yang Akhirnya Kutulis'],

  // Pembuka: malam di Desember 2026, lalu waktu diputar mundur ke awal. Bab 12 kembali ke malam yang sama. [KARANG]
  ulang: {
    jam: '03.50',
    pesan: ['maaf', 'kamu apa kabar', 'aku kangen'], // diketik lalu dihapus, tidak pernah terkirim
    teks: ['Desember 2026. Aku belum tidur.', 'Kalau waktu bisa diulang,', 'aku mau mulai dari mana?'],
    tombol: 'Tahan \u2190 putar balik',
    tanggal: ['12 Des 2026', '9 Des 2026', '8 Nov 2026', '7 Nov 2026', '2 Okt 2026', '29 Agu 2026', '28 Agu 2026', '14 Agu 2026', 'Jul 2026', 'Apr 2026', 'Jul 2025', '12 Jan 2025', 'Des 2024']
  },

  // Sebelum semuanya. Kalimat yang tercoret di sini kembali di bab 14.
  prolog: {
    buka: [
      ['', 'Riki. Mahasiswa Ilmu Aktuaria di Jogja. Waktu pandemi, tiap hari main game dan ngobrol sama teman online, sampai lancar bahasa Inggris.'],
      ['', 'Orang bilang dia pintar. Yang nggak mereka tahu, selalu ada yang terasa berat, dan dia sendiri nggak tahu apa.'],
      ['', 'Psikolog pernah bilang: catat dan renungkan perasaanmu tiap hari.']
    ], // [FAKTA]
    tgl: 'Desember 2024',
    hari: [ // [KARANG] kalimatnya, dari isi prolog timeline
      [{ t: 'Aku capek, tapi nggak tahu karena apa.', kunci: true }, { t: 'Rasanya berat, dan kubawa sendiri.', kunci: true }, 'Hari ini biasa aja.'],
      [{ t: 'Aku mau cerita, tapi nggak tahu caranya.', kunci: true }, 'Hari ini juga biasa aja.']
    ],
    tutup: [
      ['', 'Sudah dicatat. Masih ada yang mengganjal.'],
      ['aku', 'Lebih gampang ngobrol sama orang yang nggak kenal aku.', 'netral'] // [KARANG]
    ]
  },

  // 12 Januari 2025
  bab1: {
    buka: [
      ['', '12 Januari 2025. Liburan semester, di rumah orang tua, di Cimahi. Aku gabut.'],
      ['', 'Ada aplikasi untuk telepon orang asing, buat latihan bahasa Inggris. Satu panggilan cuma tujuh setengah menit.']
    ],
    // [FAKTA] topiknya, [KARANG] kalimatnya
    ronde: [
      { pilih: ['Hi! Where are you from?', 'Hello, stranger. Can you hear me?'], gagap: 'H-hi... uh... you from where?', balas: ['Hii! I\'m from Medan. You?'] },
      { pilih: ['Cimahi, but I study in Jogja.', 'Jogja. Actuarial science. So much math.'], gagap: 'I study... math... many math.', balas: ['I\'m still in 11th grade.', 'I want to study abroad someday.'] },
      { pilih: ['Me too. I once applied to Japan.', 'I had the same dream. Japan.'], gagap: 'Me too! Japan! I mean... once.', balas: ['Wait, a scholarship?', 'Tell me everything!'] },
      { pilih: ['I got to the final interview. Then, no.', 'So close. Lost at the final interview.'], gagap: 'Final... but not final. Failed.', balas: ['That\'s still so cool though!', 'Oh no, the time...'] }
    ],
    gagapBalas: 'Hahaha, take your time!',
    pamit: ['It was nice talking to you.', 'Good luck with your dream!'],
    pamitBalas: 'You too! Bye!',
    ulasan: 'Wanna Talk More', // [ASLI]
    sesudah: [
      ['', 'Untuk lanjut ngobrol, harus punya balon. Itu mata uang di aplikasinya.'],
      ['aku', 'Capek, ah. Udahan dulu.', 'netral']
    ],
    // [FAKTA] dia menonton semua iklan demi balon
    sisiDia: [['', 'Di kamar lain, ada yang belum mau udahan.']],
    iklan: ['Iklan 1/3: panci anti lengket', 'Iklan 2/3: game yang katanya seru', 'Iklan 3/3: panci lagi'],
    pesan: ['hii, sorry it took me this long to chat because I dont have any tickets, and I have to watch the ads first hahah', 'I\'d like to know further information regarding the scholarship u told meee', 'sawryyy kalau kesannya ga sopannn'], // [ASLI]
    tglPesan: '12 Jan 2025',
    tutup: [['', 'Dia nonton semua iklan cuma untuk mengirim pesan itu. Aku nggak lihat.']]
  },

  // Januari 2025 sampai Agustus 2026. Isi chat semuanya [ASLI].
  bab2: {
    buka: [['', '10 Februari 2025. Hari pertama semester 2. Aku buka aplikasinya lagi, dan ternyata pesan itu sudah sebulan di sana.']],
    jejak: [
      { tgl: 'Feb 2025', tempat: 'kampus', chat: [['aku', 'hiii'], ['aku', 'i am so sorry'], ['aku', 'i didn\'t use this app for long time']],
        narasi: [['aku', 'Info beasiswanya nggak kukasih. Kupikir sudah telat. Jahat juga, kalau dipikir-pikir.', 'netral']] },
      { tgl: 'Feb 2025', tempat: 'kampus', chat: [['dia', 'hahahah I wasnt expecting a reply though'], ['dia', 'itsss okayy'], ['dia', 'thanks for replying']],
        narasi: [['', 'Yang ini juga nggak kulihat. Setahun lebih.']] },
      { lompat: ['Mar 2025', 'Jul 2025', 'Okt 2025', 'Des 2025'], tempat: 'kampus',
        narasi: [['', '2025 berat. Ada masalah di rumah. Aku menutup diri dari semua orang, dan putus dengan pacarku waktu itu.'], ['', 'Aku menyibukkan diri. Orang lihat aku punya aura sendiri. Yang nggak mereka tahu, aku nggak punya siapa-siapa.']] },
      { lompat: ['Jan 2026', 'Feb 2026', 'Mar 2026', 'Apr 2026'], tempat: 'gunung',
        narasi: [['', '2026, aku janji belajar menghargai diriku sendiri. Ke Jakarta sendirian. Belajar DJ. Naik Gunung Sumbing.'], ['aku', 'Pelan-pelan, aku mulai suka jadi aku.', 'senyum']] },
      { tgl: 'Apr 2026', tempat: 'gunung', chat: [['aku', 'hii just checkin in, how u doin so far??']] },
      { lompat: ['Mei 2026', 'Jun 2026'], tempat: 'kampus', chat: [['dia', 'sorry late reply!! well things happened, I got accepted to UGM by SNBP hahaha'], ['dia', 'hbu there?'], ['aku', 'YOW CONGRATSSSS??!!!!'], ['aku', '25 batch yea??? or 26 batch??']],
        narasi: [['aku', 'Kampus yang sama. Lucu kalau suatu hari ketemu. Sebagai teman, of course.', 'senyum']] },
      { lompat: ['Jul 2026'], tempat: 'jepang',
        narasi: [['', 'Juli, aku akhirnya ke Jepang. Program musim panas di Nara. Dari yang awalnya orang asing, ternyata bisa jadi teman.']],
        chat: [['dia', '26!!'], ['dia', 'im in faculty econs n business'], ['dia', 'THANKSSS LOL APPRECIATE IT']] },
      { lompat: ['Agu 2026'], tempat: 'kampus', chat: [['aku', 'hii ciee lagi pionir'], ['aku', 'how was ur first day HAHAHA']] }
    ],
    langsungBuka: [['', '14 Agustus 2026. Untuk pertama kalinya, kami membuka aplikasi itu di waktu yang sama.']],
    langsung: [['dia', 'OMG HOW DID U KNOW 3 agus lagi pionirr'], ['dia', 'it was amazing!! the whole week was amazing'], ['aku', 'i remembered i was that excited too'], ['dia', 'U WENT THERE?'], ['aku', 'I AM UGM STUDENT WYM'], ['dia', 'WAIT BRO I THOUGHT U WENT TO JAPAN'], ['aku', 'NOOO'], ['aku', 'i was in japan 2 weeks ago'], ['dia', 'KAMU FAKULTAS APA OMAIGAT'], ['aku', 'SANTAI'], ['aku', 'im 24 batch. otw tua'], ['dia', 'gamatu'], ['aku', 'Please stoppp'], ['dia', 'NGAKAK BGT JIRSS GA ESPEK'], ['aku', 'u free rn? hop in a call'], ['dia', 'WAT'], ['dia', 'WAIT'], ['dia', 'mba kostnya lg bersihin my room'], ['dia', 'DO U MIND WAITING'], ['aku', 'yeaa np']],
    telepon: 'E: telepon',
    tutup: [['', 'Kali ini panggilannya satu jam. Nggak ada yang menghitung mundur.']]
  },

  // 28 Agustus 2026
  bab3: {
    buka: [
      ['', '28 Agustus 2026. Hari kedua GELEX, 16.45. Aku menjemputnya di FEB. Sebelumnya, dia kirim selfie.'],
      ['dia', 'Jika km melihat sosok ini, maka ini adalah diri q ok.', 'netral'], // [ASLI]
      ['aku', 'Ketemu.', 'senyum']
    ],
    teman: [['teman', 'Eh, Riki! Tumben nggak sendirian.', 'senyum'], ['aku', 'Hehe. Duluan, ya.', 'senyum']], // [KARANG]
    pingpong: [['aku', 'Lihat, ada mesin pingpong. Aku coba, ya.', 'senyum'], ['dia', 'Kena semua, lho!', 'senyum']],
    stiker: [['aku', 'Dapat stiker! Nih, buat kamu aja.', 'senyum'], ['dia', 'Lucu banget!', 'senyum']],
    roulette: [['dia', 'Kita putar yang ini, yuk!', 'senyum']],
    tantangan: [['', 'Tantangannya: dia harus foto di booth ini.'], ['dia', 'Kamu ikut juga. Sini!', 'senyum']],
    fotoOk: [['', 'Foto pertama kami berdua. Aku senyum lebar banget.']],
    fotoBuram: [['', 'Foto pertama kami berdua. Agak buram, tapi senyumku lebar banget.']],
    tako: [['dia', 'Capek, tapi seru!', 'senyum'], ['', 'Takoyaki, minum, dan cerita ke mana-mana sampai jam delapan malam.'], ['aku', 'Aku nggak pernah sebahagia ini.', 'senyum']],
    belum: [['aku', 'Jangan pulang dulu. Masih ada yang belum kita coba.', 'senyum']],
    pulang: [['aku', 'Yuk, aku antar pulang.', 'senyum']],
    motor: { // [FAKTA] pulang naik motor, [KARANG] kalimatnya
      berangkat: 'Jam delapan lewat. Pulangnya kami motoran.',
      spion: 'Beberapa kali aku lihat spion. Bukan buat lihat jalan.',
      merah: 'Lampu merah.',
      semoga: 'Biasanya aku kesal. Malam itu aku berharap lampunya lama.',
      tahan: 'Tahan E: tahan lampu merahnya',
      berhenti: 'Kalau bisa, kuhentikan waktunya di sini.',
      hijau: 'Tapi lampunya hijau juga.',
      sampai: 'Dia melambaikan tangan sampai pagarnya tertutup.'
    },
    chat: 'kak liki, thank you so much for today, really enjoyed it', // [ASLI]
    chatSesudah: [['aku', 'Kak Liki, katanya.', 'senyum']]
  },

  // 29 Agustus 2026
  bab4: {
    buka: [
      ['', '29 Agustus. Malam konser. Dia baru selesai acara jurusan, jadi untung ada tiket fast track.'],
      ['aku', 'Kubilang tiketnya dikasih. Padahal kubeli.', 'senyum'],
      ['', 'Lagu band ini biasanya sedih. Tapi ada satu yang rasanya pas banget waktunya.']
    ],
    ramai: [['dia', 'Kamu hafal semua!', 'senyum']], // [KARANG]
    sepi: [['dia', 'Kamu salah terus, tapi seru!', 'senyum']], // [KARANG]
    // Cutscene pulang konser. Kalimat dia baru terbaca utuh waktu jalan ke parkiran.
    kalimat: 'Mau tau gak biar aku gak ilang gimana?', // [ASLI]
    hah: 'Hah? Nggak kedengeran!',
    genggam: 'E: genggam',
    minum: [['', 'Jam enam kami masuk, beli minum, lalu cari tempat berdiri. Bahunya sesekali menyentuh lenganku.']], // [FAKTA] jam dan minumnya, [KARANG] sisanya
    ternyata: 'Ternyata itu yang tadi dia bilang.', // [FAKTA]
    ayun: 'Kami mengayun-ayunkan tangan sampai parkiran di basemen.', // [FAKTA]
    indah: 'Rasanya indah sekali.', // [FAKTA]
    chat: [['aku', 'kamsia sudah menjadi my first gelek date'], ['dia', 'y km jg first aku kok'], ['dia', 'I CANT STOP TOO I REALLY ENJOYEDDDDD THE DATE YH']], // [ASLI]
    tutup: [['', 'Pesan itu kuberi bintang, supaya nggak hilang.']]
  },

  // 2 September sampai 2 Oktober 2026
  bab5: {
    bilikBuka: [['', '2 September. Photobooth pertama kami. Misinya: meniru empat foto meme.']],
    pose: ['Time out', 'Berdoa', 'Marmut', 'Syok'],
    bilikTutup: [['dia', 'Yang terakhir muka kita parah banget!', 'senyum']], // [KARANG]
    suratBuka: [['', '3 September, 00.32. Ulang tahunku.']],
    surat: [ // [ASLI], dipotong
      'Happy birthday kak Rikiiii',
      'These past few days with you felt so colorful. Just like I said I really like the way we met. Little did I expect that we would meet this way :D',
      'I am beyond happy that I got to meet you, so grateful that we chose to keep in contact.',
      'You are one who is very nice, charming, kind, amazing, cool, listening, caring and narsis above all.',
      'I hope my messages are read by you with the same sincerity I put into writing them.\n\nWholeheartedly.'
    ],
    suratTutup: [['aku', 'Kubaca berkali-kali malam itu.', 'senyum'], ['', 'September penuh hal kecil. Jibbits untuk Crocs-ku. Es krim McD Jakal malam-malam.']],
    siapBuka: [['aku', 'Bingkai kayu, kertas hitam, spidol putih. Tinggal bunganya. Aku nggak ngerti artinya, jadi kupilih yang kelihatan seperti dia.', 'senyum']],
    bungaTutup: [['', 'Dan satu buku saku kecil, isinya perjalanan kami sejak Januari 2025. Sisanya kukosongkan, supaya dia bisa menulis juga.']],
    mobilBuka: [['', '2 Oktober 2026. Dia baru selesai kelas. Dia kira kami cuma mau ke Pakuwon.']],
    detik: ['Jantungku nggak pernah secepat ini.', 'Aku sudah latihan kalimatnya semalaman.', 'Yang keluar cuma dua kata.'], // [KARANG]
    kejutan: [['dia', 'HAH?', 'kaget'], ['aku', 'Jadi... may I?', 'senyum'], ['dia', 'Iya! Mau!', 'senyum']], // [FAKTA] diterima, [KARANG] kalimatnya
    tutup: [['', 'Malam itu kami makan sushi. Sebagai pacar.'], ['aku', 'Kupikir, dia orangnya.', 'senyum']]
  },

  // 18 Oktober sampai 7 November 2026
  bab6: {
    buka: [['', '18 Oktober. Sudah beberapa hari dia nggak seantusias biasanya. Aku tanya kenapa.']],
    ribut: [ // [ASLI], dipotong
      ['dia', 'to be honest, I havent known you well'], ['dia', 'aku merasa aku jadian sama kamu kecepetan'], ['dia', 'yang ngerokok, dugem, and just different style of dating, Kak'],
      ['aku', 'so what? this whole time kamu ga bilang tentang ini?'], ['dia', 'gak, emang kan aku ga tau, sekarang mulai tau'], ['dia', 'i was so interested in you kak, the excitement was damn real']
    ],
    jujur: [
      ['aku', 'Soal rokok, aku memang sudah janji berhenti, dan aku lagi berusaha.', 'sedih'],
      ['aku', 'Soal minum, aku pernah bilang nggak akan. Lalu tetap minum, karena nggak enak sama teman.', 'sedih']
    ],
    mobilBuka: 'Kami bicara di mobil, di pojok parkiran McD.', // [FAKTA]
    mobil: [ // [FAKTA]
      ['dia', 'Aku takut kamu nggak diterima keluargaku. Kamu bukan Cina, bukan Buddha. Terus gaya hidupmu...', 'sedih'],
      ['aku', 'Bilang dulu ke orang tuamu. Kalau memang nggak boleh, kita selesai aja.', 'sedih'],
      ['', 'Beberapa hari kemudian dia cerita. Ternyata orang tuanya nggak masalah. Yang penting orangnya baik.'],
      ['', 'Kami balikan.']
    ],
    malBuka: [['', '7 November, malam Minggu. Kami baru selesai nonton Laut Bercerita.'], ['aku', 'Maaf ya, kemarin aku ketiduran. Habis ini jadi makan sate padang.', 'senyum']],
    cookies: [['dia', 'Beli ini, yuk!', 'senyum']],
    pesan: [['', 'Cookies-nya masih dipanggang. Kami duduk menunggu.']],
    kacaBuka: [['', 'Di depan kursi kami ada kaca besar. Kami berdua kelihatan di sana.'], ['aku', 'Duduk berdua begini, kelihatan cocok juga.', 'senyum']], // kalimat aku [KARANG]
    lirikHint: 'Dia ketawa sendiri lihat hp.     E: ikut lihat',
    lirik: [['aku', 'Lihat apa?', 'senyum'], ['dia', 'Nggak. Nggak apa-apa.', 'netral'], ['', 'Dia memalingkan hp-nya.'], ['', 'Di kaca, aku masih senyum. Aku belum tahu apa-apa.']],
    sate: [['', 'Malamnya kami tetap makan sate padang, lalu Tempo Gelato. Dia nggak seantusias dulu.'], ['aku', 'Mungkin karena kemarin aku ketiduran. Mungkin aku yang kurang.', 'netral']], // [FAKTA]
    malamChat: [['aku', 'kalo aku minta kamu take care aku lebih boleh gakk'], ['dia', 'take care gimana?']], // [ASLI]
    tutup: [['', 'Aku cuma ingin diperhatikan sedikit lebih. Dia bilang oke. Kukira setelah itu dia tidur.']]
  },

  // 8 November 2026, pagi
  bab7: {
    buka: [['', '8 November. Pagi ini rekam video tutor. Siang nanti aku harus kasih sambutan sebagai ketua himpunan.']],
    rusak: [['aku', 'Pen tablet-ku mati. Harus selesai hari ini juga, lagi.', 'sedih'], ['aku', 'Untung dia kasih pinjam tabletnya, lengkap sama password-nya. Tadi kutaruh di kasur.', 'netral']],
    pinjam: [['aku', 'Oke. Sekarang tinggal rekam.', 'netral']],
    mejaBelum: [['aku', 'Mejanya siap. Tabletnya yang belum.', 'netral']],
    kasurBelum: [['aku', 'Cek alatku dulu di meja.', 'netral']],
    telepon: [ // [FAKTA], kalimat Inggrisnya [ASLI]
      ['aku', 'Dari pagi dia kelihatan kurang semangat. Kutelepon sebentar, deh.', 'netral'],
      ['dia', 'Aku lagi pengen sendiri aja.', 'netral'],
      ['aku', 'Something happened? I want you to communicate to me.', 'netral'],
      ['dia', 'Ada kating yang chat aku. Kayaknya dia mau deketin aku.', 'sedih'],
      ['aku', 'Tabletnya lagi di aku. Boleh kulihat chat-nya?', 'netral'],
      ['dia', '...Boleh.', 'sedih']
    ],
    // siapa: 'x' lawan bicara, 'dia'. {b: n} = kalimat buram n baris. {c} = suara hatiku. keras = kalimat yang menusuk
    chat1: { atas: 'Kating', isi: [ // [FAKTA]
      ['x', { b: 1 }], ['dia', { b: 2 }], ['x', 'roti subuh udah pernah coba?'], ['dia', 'pernah dibeliin'], ['', 'Itu aku yang beliin.'],
      ['x', { b: 2 }], ['dia', { b: 1 }], ['dia', 'udah nonton Laut Bercerita'], ['', 'Semalam. Sama aku. Dia nggak bilang.'],
      ['x', { b: 1 }], ['dia', { b: 2 }], ['x', { b: 1 }], ['', 'Sampai tengah malam. Kukira dia sudah tidur.']
    ] },
    // Diucapkan dia di telepon ke aku, sambil aku baca chat itu
    siapapun: {
      tanya: [['aku', 'Kenapa kamu nggak bilang kalau kamu punya pacar?', 'sedih']], // [KARANG] kalimatnya
      dia: 'Aku lagi ga mau berhubungan sama siapapun.', // [ASLI]
      siapapun: 'siapapun.',
      nama: 'Pacar: Riki',
      teks: ['Dia bilang itu ke aku. Di telepon.', 'Ke pacarnya.', 'Terus, aku ini siapa?']
    },
    antara: [['aku', 'Dia ketawa seperti dulu waktu sama aku. Harusnya aku berhenti di sini.', 'sedih'], ['', 'Ada satu chat lagi, dengan temannya. Waktunya: semalam, habis kami pulang dari mal.']],
    chat2: { atas: 'Temannya', isi: [ // [ASLI], dipotong
      ['x', { b: 1 }], ['dia', 'w tadi lg buka rc lu tbtb si kanan ngintip'], ['dia', 'w lgsg reflek minggir'], ['', '"Kanan" itu aku. Namaku dibalik, biar nggak ketahuan.'],
      ['x', { b: 1 }], ['dia', 'tp w ud lost spark ma dy'], ['x', { b: 2 }], ['dia', 'temen w blg: kek beauty n the beast (litrally beast)', 1], ['dia', 'dan w setuju', 1],
      ['x', { b: 1 }], ['dia', 'UDH PNDK'], ['dia', 'short torso lg', 1], ['', 'Di depan kaca besar itu, ini yang dia lihat.'],
      ['dia', 'itupun sejajar kebantu rambut dia yg ngembang', 1], ['x', { b: 1 }], ['dia', 'w gk suka rmbt dia', 1], ['x', { b: 1 }], ['dia', 'dia ga setara ama w', 1]
    ] },
    sesudah: [
      ['', 'Tanganku gemetar. Dia menutup teleponnya.'],
      ['', 'Aku bilang ke panitia ada urusan mendadak. Sambutannya batal. Videonya juga.'],
      ['', 'Di depanku, dia nggak pernah kelihatan begitu. Sekali pun.']
    ],
    // Dua sisi dari orang yang sama. manis dari surat ulang tahun, pahit dari chat. Semuanya [ASLI].
    duaVersi: {
      manis: ['very nice', 'charming', 'kind', 'caring', 'I really enjoyed it', 'beyond happy'],
      pahit: ['short torso', 'litrally beast', 'w gk suka rmbt dia', 'dan w setuju', 'lost spark', 'ga setara'],
      tanya: 'Yang mana yang beneran dia?',
      pilih: ['Yang ini.', 'Yang ini.'],
      salah: ['Bukan.', 'Bukan juga.', 'Dua-duanya dia.'],
      tutup: ['Dua-duanya ditulis orang yang sama.', 'Kalau yang ini benar, yang itu apa?']
    }
  },

  // Siang itu, di dalam kepala
  bab8: {
    buka: [['', 'Kata-kata itu nggak berhenti waktu layarnya mati.'], ['aku', 'Aku harus jalan terus.', 'sedih']],
    kenangan: {
      foto: [['aku', 'Waktu kita difoto, aku senyum selebar itu. Kamu lagi mikir apa?', 'sedih']],
      stiker: [['aku', '"Nice, charming, kind." Itu juga kamu yang nulis. Yang mana yang benar?', 'sedih']],
      tako: [['aku', 'Aku nggak pernah sebahagia itu. Itu beneran. Dariku, itu beneran.', 'sedih']]
    },
    cermin: 'Pantulannya bukan aku. Geser sampai kembali.',
    sesudahCermin: [
      [['aku', 'Badan ini yang naik Gunung Sumbing. Nggak ada yang salah.', 'netral']],
      [['aku', 'Muka ini yang bikin orang asing di Jepang mau jadi temanku.', 'netral']],
      [['aku', 'Rambut ini rambutku. Dari dulu juga begini.', 'netral']]
    ],
    bayang: [
      ['bayang', 'Badanku pendek. Mukaku jelek. Rambutku jelek.', 'sedih'],
      ['aku', 'Itu bukan suara dia lagi.', 'sedih'],
      ['aku', 'Itu suaraku.', 'sedih']
    ],
    pilihan: ['Lawan', 'Lari', 'Peluk'],
    lawan: [['bayang', 'Kamu marah ke aku. Aku juga. Terus kita ke mana?', 'sedih']],
    lari: [['bayang', 'Kamu lari ke mana pun, aku ikut.', 'sedih']],
    peluk: [
      ['bayang', 'Capek, ya. Bangun lagi dari awal.', 'sedih'],
      ['aku', 'Iya. Capek.', 'pejam'],
      ['aku', 'Tapi kita pernah bisa. Awal tahun ini kita bisa.', 'netral']
    ]
  },

  // 8 November jam 1 siang sampai 9 malam, lalu Senin 9 November 2026. {t, kunci} = kalimat yang tidak bisa diucapkan pemain [KARANG]
  bab9: {
    buka: [['', 'Aku nggak ingin ketemu siapa-siapa. Tapi dia tahu lokasiku, dan jam satu siang dia datang.']],
    pecahan: ['tulus?', 'kecepetan', 'putus aja', 'jangan', 'kamu cakep', 'beast', 'aku labil', 'kenapa?', 'maaf', 'Medan', 'percaya'], // potongan debat empat jam [FAKTA]
    putus: [['dia', 'Kita putus aja. Aku udah terlanjur jahat sama kamu.', 'sedih']],
    kunci1: [{ t: 'Kenapa bilangnya ke orang lain, bukan ke aku?', kunci: true }, { t: 'Yang mana yang beneran kamu?', kunci: true }, '...'],
    peluk: [['', 'Dia mau memegang tanganku.']],
    mundur: '\u2190 mundur',
    debat: [
      ['dia', 'Waktu kamu nembak, aku kebawa suasana. Ini terlalu cepat. Nanti aku juga balik ke Medan.', 'sedih'],
      ['aku', 'Hidup kita jalan kita sendiri. Kalau kamu tulus, ini bisa kita tanggung bareng.', 'sedih']
    ],
    balik: [
      ['', 'Jam lima sore. Sudah empat jam. Waktu aku akhirnya mau putus, justru dia yang nggak mau.'],
      ['dia', 'Aku yang bodoh. Aku nggak bisa menghargai kebaikanmu. Aku masih hidup di fantasiku soal cowok sempurna.', 'sedih'],
      ['dia', 'Kamu cakep. Beneran. Aku janji nemenin kamu sampai kamu bisa lupa semua yang aku bilang.', 'sedih']
    ],
    percaya: [
      [['aku', 'Aku mau percaya.', 'netral']],
      [['aku', 'Aku beneran mau.', 'sedih']],
      [['aku', 'Tapi selalu berhenti di situ.', 'sedih']]
    ],
    jam9: [['', 'Jam sembilan malam, dia pulang. Kata-katanya tinggal.']],
    senin: [['', 'Senin. Aku tetap harus kuliah.']],
    teman: {
      tanya: [['teman', 'Putusin aja. Kalau dia tulus, dia nggak bakal ngomong gitu.', 'netral']], // [FAKTA]
      pilih: [{ t: 'Aku tahu. Tapi aku masih sayang.', kunci: true }, { t: 'Aku jadi malu sama badanku sendiri.', kunci: true }, 'Iya. Nanti kupikirin.'],
      balas: [['teman', 'Oke. Kalau butuh apa-apa, bilang, ya.', 'netral']]
    },
    kaca: {
      tanya: [['', 'Ada pantulanku di kaca toko.']],
      pilih: [{ t: 'Aku nggak sejelek itu.', kunci: true }, { t: 'Aku jadi benci lihat kaca.', kunci: true }, 'Jangan lihat. Jalan terus.'],
      balas: []
    },
    belum: [['aku', 'Belum mau pulang. Kepalaku masih penuh.', 'netral']],
    tutup: [['', 'Aku masih ingin coba percaya. Tapi aku nggak yakin bisa lupa.']]
  },

  // 9 November sampai awal Desember 2026.
  // Kedekatan fisik dan permintaan yang terlalu pribadi sengaja tidak ditampilkan dan tidak dirinci.
  bab10: {
    buka: [['', 'Dia bilang mau nemenin aku lagi. Jadi hari demi hari jalan lagi. Kami tetap ke kafe, tetap belajar bareng.']], // [FAKTA]
    belajar: ['Kalkulus. Dia serius banget.', 'Aku sibuk nunjukin dia ke kamera. Dia nggak sadar.', 'Terus dia nyender.', 'Sebentar itu, kepalaku diam.'], // [FAKTA] dari videomu, [KARANG] kalimatnya
    sesudahBelajar: [['', 'Di sampingnya, rasanya seperti dulu. Yang beda itu malamnya.']], // [FAKTA] tenang di sampingnya, [KARANG] kalimatnya
    tenang: 'Tenang',
    tahan: 'Tahan E untuk tenang',
    malam: [
      { hari: '9 Nov', laju: 2.6, redup: 0.18,
        sendiri: [['', 'Tiap sendirian, kata-kata itu balik lagi.']],
        chat: [['aku', 'kayaknya bakal sulit buat aku percaya'], ['dia', 'aku ke tempat kamu ya']], // [FAKTA]
        tenang: [['', 'Waktu dia di sampingku, semuanya diam.']],
        pulang: [['dia', 'Aku pulang dulu, ya.', 'senyum']] }, // [KARANG]
      { hari: '10 Nov', laju: 3.4, redup: 0.42,
        sendiri: [['', 'Besoknya, sama lagi.']],
        chat: [['aku', 'aku kepikiran lagi'], ['dia', 'aku ke sana']], // [KARANG] kalimatnya
        tenang: [['aku', 'Nah. Tenang lagi.', 'pejam']],
        pulang: [['', 'Dia murung waktu pulang. Aku lihat. Aku nggak tanya.']] },
      { hari: 'Akhir Nov', laju: 4.4, redup: 0.66,
        sendiri: [['', 'Tenangnya makin pendek. Tidurku juga.']],
        chat: [['aku', 'bisa ke sini gak'], ['dia', 'iya']], // [KARANG] kalimatnya
        tenang: [['', 'Lebih lama dari kemarin, baru bisa tenang.']],
        pulang: [
          ['aku', 'Kamu kenapa? Tiap pulang dari sini, murung.', 'netral'],
          ['dia', 'Aku ngerasa kita nggak seharusnya begini. Ini bukan diriku. Aku nggak benar-benar mau.', 'sedih'], // [FAKTA]
          ['', 'Harusnya itu cukup buat bikin aku berhenti. Yang kudengar malah: jadi selama ini dia tulus atau nggak?']
        ] },
      { hari: 'Awal Des', laju: 5.2, redup: 0.86,
        sendiri: [['', 'Aku nggak bisa tidur.']],
        pilih: [{ t: 'Nggak apa-apa, kamu istirahat aja.', kunci: true }, 'Temenin aku malam ini.'],
        chat: [['aku', 'temenin aku malam ini'], ['dia', 'aku nggak mau, kak'], ['aku', 'tolong'], ['dia', 'yaudah']], // [FAKTA] awalnya dia tidak mau, [KARANG] kalimatnya
        tenang: [['', 'Dia menemaniku. Malam itu aku bisa tidur.']], // [FAKTA]
        pulang: [['aku', 'Aku nggak yakin yang kulakukan ini benar.', 'sedih']] } // [FAKTA]
    ],
    // Malam tanpa tidur. Makin dipaksa tidak memikirkannya, makin keras suaranya.
    insomnia: { jam: ['01.12', '02.47', '04.05'], tahan: 'Tahan E: pejamkan mata', teks: ['Jangan dipikirin.', 'Jangan dipikirin.', 'Makin kusuruh diam, makin keras.'] }, // [KARANG]
    tanyaHint: 'E: tanya lagi',
    tanya: [['Kamu tulus?', 'Iya.'], ['Beneran tulus?', 'Iya, Kak.'], ['Bukan karena kasihan?', 'Bukan.'], ['Sumpah?', 'Iya.'], ['Kamu tulus?', '...iya.'], ['Kamu tulus?', '...']], // [KARANG] kalimatnya
    tutup: [
      ['', 'Jawabannya nggak pernah cukup. Bukan karena dia salah jawab.'],
      ['', 'Aku sampai minta bukti. Hal-hal yang aku tahu nggak dia mau.'], // [FAKTA], sengaja tidak dirinci
      ['aku', 'Yang mau kudengar cuma: ini semua dari kamu sendiri.', 'sedih'] // [FAKTA]
    ]
  },

  // 9 sampai 12 Desember 2026. Isi chat di bab ini [KARANG]; kejadiannya [FAKTA]. Ganti dengan chat aslinya kalau mau.
  bab11: {
    buka: [['', '9 Desember. Aku ngajak putus. Bukan itu yang ada di kepalaku.']],
    beda: [ // yang dipilih pemain selalu berubah jadi 'keluar'
      { hati: ['Jangan pergi.', 'Aku takut kehilangan kamu.'], keluar: 'kita putus aja', balas: ['aku gamau putus'] },
      { hati: ['Aku juga nggak mau.', 'Syukurlah.'], keluar: 'terus mau gimana? kita gak punya jalan tengah', balas: ['aku juga gatau kak'] }
    ],
    sepuluh: [['', '10 Desember. Paginya damai. Dia baru selesai ujian.'], ['', 'Malamnya, kami membahas putus lagi.']],
    sebelas: [['', '11 Desember. Kami mentok.']],
    dorong: '\u2190 udah, putus aja',
    tarik: '\u2192 jangan pergi',
    tarikTutup: [['aku', 'Aku mau dia pergi. Aku nggak bisa tanpa dia.', 'sedih']], // [FAKTA]
    blokir: 'Tahan E untuk memblokir',
    diblokir: 'Kontak ini diblokir.',
    cek: 'E: cek hp',
    kosong: 'Nggak ada pesan.',
    jam: ['23.40', '01.15', '03.50', '06.10'],
    menunggu: [['', 'Aku yang memblokir. Aku juga yang menunggu dia mencariku.']],
    buka2: 'E: buka blokir',
    pagi: [['aku', 'kamu di mana'], ['dia', 'aku udah capek kak'], ['dia', 'aku setuju kita putus']],
    diam: ['Aku baca kalimat itu berkali-kali.', 'Dua hari aku yang bilang putus.', 'Waktu dia bilang iya, aku nggak siap.'], // [KARANG]
    kejar: 'Tahan \u2192 kejar',
    kejarTutup: [
      ['', 'Mau bagaimanapun aku mengejar, dia bilang dia sudah lelah.'], // [FAKTA]
      ['aku', 'Itu bukan yang sebenarnya kumau.', 'sedih'], // [FAKTA]
      ['', '12 Desember 2026. Kami selesai.']
    ]
  },

  // Pembuka bab 12, bagian 1: album bersama yang masih ada sesudah putus.
  album: {
    judul: 'Album kita', jumlah: '220 foto', // [FAKTA] jumlahnya
    orang: '2 orang', pemilik: 'pemilik', bisa: 'bisa lihat dan tambah foto',
    teks: ['Albumnya belum kuhapus.', 'Masih ada dua orang di sini.', 'Kamu masih suka lihat juga?', 'Albumnya nggak bilang.'], // [FAKTA] pertanyaannya, [KARANG] kalimatnya
    hint: 'Tahan \u2191 terus ke atas',
    tanggal: ['Des 2026', 'Nov 2026', 'Okt 2026', 'Sep 2026', '28 Agu 2026'],
    sebelum: ['14 Agu 2026', 'Jul 2026', 'Apr 2026', 'Jul 2025', 'Feb 2025', '12 Jan 2025'], // foto sudah habis, waktunya tetap mundur
    lewat: 'Fotonya habis. Waktunya belum.'
  },
  // Pembuka bab 12, bagian 2: mesin waktu anak aktuaria. Yang bisa diubah cuma bagianku. [KARANG]
  simulasi: {
    tgl: '12 Jan 2025', putaran: 'PUTARAN',
    buka: ['Kalau semuanya bisa diulang dari nol,', 'aku ubah apa dulu?'],
    ubah: [
      { t: 'Langsung kirim info beasiswanya', aku: 'Ini info beasiswanya. Semoga kamu lolos.', cerita: 'Kali ini infonya sampai hari itu juga.' },
      { t: 'Nggak buru-buru nembak', aku: 'Kita kenalan pelan-pelan aja, ya.', cerita: 'Kali ini aku menunggu sampai kami lebih kenal.' },
      { t: 'Jujur soal minum', aku: 'Semalam aku minum. Aku mau kamu dengar dari aku.', cerita: 'Kali ini aku bilang sebelum dia harus bertanya.' }
    ],
    hasil: 'Hasil: belum ketemu', lagi: ['Ulang.', 'Ulang lagi.', 'Lagi.'],
    kecil: ['nggak ketiduran sebelum sate padang', 'tanya dulu, baru menebak', 'dengar sampai selesai', 'berhenti waktu dia bilang nggak mau', 'nggak memblokir', 'bilang jangan pergi'],
    macet: ['Dia: bukan variabel.', 'Tidak bisa dihitung.'],
    legenda: ['bagianku', 'bagian dia'],
    sadar: ['220 putaran. Yang bisa kuubah cuma aku.', 'Jadi seandainya benar-benar dari nol,', 'aku tetap harus menunggu kamu yang jawab.'],
    sambung: 'Menghubungkan...'
  },

  // Malam yang sama dengan pembuka. Tiga saat diulang; kali ini yang tercoret justru kalimat yang dulu keluar. [KARANG]
  // Mesin ini hanya bisa mengulang bagianku. Jawaban dia sengaja tidak dikarang.
  bab12: {
    buka: [['', '03.50. Aku sudah di sini lagi.'], ['aku', 'Sekali aja. Aku mau bilang yang benar.', 'netral']],
    jalan: '\u2190 mundur',
    ulangi: 'Ulangi',
    kosong: 'Jawaban dia: tidak ada data',
    pintu: [
      { tgl: '9 Des 2026', dulu: 'Dulu aku bilang: kita putus aja.',
        pilih: [{ t: 'kita putus aja', kunci: true }, 'jangan pergi, aku takut kehilangan kamu'],
        kirim: ['jangan pergi. aku takut kehilangan kamu', 'tapi kalau kamu capek, bilang aja. aku dengerin'] },
      { tgl: 'Awal Des 2026', dulu: 'Dulu aku bilang: temenin aku malam ini.',
        pilih: [{ t: 'temenin aku malam ini', kunci: true }, 'nggak apa-apa, kamu istirahat aja'],
        kirim: ['nggak apa-apa, kamu istirahat aja'],
        tarik: 'Tahan E: tarik napas', buang: 'Lepas: buang napas',
        sesudah: [['aku', 'Lebih lama. Tapi ternyata aku bisa tenang sendiri.', 'pejam']] },
      { tgl: '8 Nov 2026, 13.00', dulu: 'Dulu aku diam.',
        pilih: [{ t: '...', kunci: true }, 'Kenapa bilangnya ke orang lain, bukan ke aku?'],
        ucap: [['aku', 'Kenapa bilangnya ke orang lain, bukan ke aku?', 'netral'], ['aku', 'Itu sakit. Aku mau dengar alasanmu, pelan-pelan aja.', 'netral']] }
    ],
    data: [['', 'Aku menunggu jawabannya. Nggak ada.'], ['', 'Yang bisa kuulang cuma bagianku. Jawaban dia bukan punyaku.']],
    merah: ['28 Agustus. Lampu merah yang dulu kutahan.', 'Kalau waktu bisa diulang, aku mau bicara lebih tenang.', 'Aku nggak mau kehilangan kamu.'],
    lepas: 'E: biarkan hijau',
    hijau: 'Tapi waktu tetap harus jalan.'
  },

  // Hari-hari indah, diputar sekali lagi. Satu lagu utuh, tanpa tombol. Kejadiannya [FAKTA] dari timeline, kalimatnya [KARANG].
  // urutan: [panjang dalam bar, adegan, tanggal, [[mulai, selesai, kalimat]]]. mulai dan selesai 0..1 dari panjang adegannya. Jumlah bar jangan diubah supaya tetap pas dengan lagunya.
  bab13: {
    urutan: [
      [4, 'telepon', 'Jan 2025', [[0.24, 0.94, 'Kali ini nggak ada yang mau kuubah.']]],
      [4, 'parkour', 'Agu 2026', [[0.12, 0.9, 'Kamu jago banget parkour. Aku ketinggalan terus.']]],
      [4, 'feb', '28 Agu 2026, 16.45', [[0.3, 0.94, 'Pertama kalinya aku lihat kamu beneran.']]],
      [4, 'gelex', '', [[0.1, 0.8, 'Kita muterin semua tenda.']]],
      [4, 'tako', '', [[0.1, 0.9, 'Takoyaki, minum, dan cerita sampai jam delapan.']]],
      [4, 'motor', '', [[0.1, 0.8, 'Pulangnya kita motoran.']]],
      [4, 'spion', ''],
      [4, 'konser', '29 Agu 2026'],
      [2, 'selfie', ''],
      [4, 'tangan', '', [[0.5, 0.95, 'Biar nggak ilang.']]],
      [3, 'jalan', '', [[0.06, 0.94, 'Kita ayun-ayunin tangan sampai parkiran.']]],
      [2, 'booth', '2 Sep 2026'],
      [2, 'jibbits', '6 Sep 2026'],
      [2, 'buket', ''],
      [4, 'mayi', '2 Okt 2026'],
      [5, 'gelap', '', [[0.1, 0.46, 'Aku tahu lanjutannya.'], [0.55, 0.95, 'Tapi yang ini juga beneran.']]],
      [4, 'sushi', '', [[0.08, 0.9, 'Nggak harus urut. Yang penting pernah ada.']]],
      [5, 'belajar', '', [[0.1, 0.8, 'Kamu nyender sambil tetap nulis.']]],
      [5, 'eskrim', '', [[0.06, 0.6, 'Es krim McD Jakal, malam-malam.']]],
      [5, 'chat', '', [[0.7, 0.98, 'Yang itu kuberi bintang.']]],
      [5, 'sma', '', [[0.08, 0.8, 'Kamu pernah kuajak lihat SMA-ku, malam-malam.']]],
      [5, 'lampu', '', [[0.1, 0.8, 'Lampu merah yang kuharap lama.']]],
      [6, 'kamu', '', [[0.03, 0.3, 'Cara kamu ketawa.'], [0.34, 0.49, 'Cara kamu kaget.'], [0.51, 0.65, 'Cara kamu malu.'], [0.69, 0.97, 'Cara kamu lihat aku.']]],
      [6, 'kilat', ''],
      [5.5, 'cahaya', ''],
      [14, 'pudar', '', [[0.1, 0.42, 'Aku cuma mau merasakannya sekali lagi.']]]
    ],
    chat: [ // [ASLI], yang terakhir yang diberi bintang
      ['dia', 'iyaa keren juga lu ya'], ['dia', 'eh aku lupa, semangatnya'], ['dia', 'kak liki, thank you so much for today, really enjoyed it'], ['aku', 'kamsia sudah menjadi my first gelek date'], ['dia', 'y km jg first aku kok'], ['dia', 'I CANT STOP TOO I REALLY ENJOYEDDDDD THE DATE YH', 1]
    ]
  },

  // Malam tahun baru, tepat sebelum lagu penutup. Kata-katanya dari Riki sendiri [ASLI]. Angka = detik di audio/ingat.mp3
  tahunBaru: {
    kata: [
      [4.5, 8.9, 'Sometimes I wish I could go back in time.'],
      [9.1, 13.1, 'I\'ve always hated letting go.'],
      [13.4, 17.7, 'I hate the last episode of a show I love.'],
      [18, 22.2, 'I hate the last day of a vacation.'],
      [22.5, 26.6, 'And I hate the last day of the year.'],
      [27.4, 31.1, 'But now I\'m forced to move on.'],
      [31.4, 35.4, 'I don\'t even know if I want to.'],
      [35.8, 40, 'I\'m scared that moving on means forgetting.'],
      [40.3, 44.3, 'Forgetting the moments, forgetting you.'],
      [44.7, 48.4, 'And even if I remember what happened,'],
      [48.6, 52.1, 'I\'m scared I forget how it felt.'],
      [53.4, 57.4, 'I wish I could go back,'],
      [57.9, 62.4, 'not to change anything,'],
      [65, 72.4, 'just to feel it one more time.']
    ],
    kredit: ['TAMAT', 'episode terakhir', '', 'terima kasih', 'sudah menonton'] // [KARANG]
  },

  // Sesudahnya. Buku yang sama dengan prolog, tapi kali ini tidak ada yang dicoret.
  bab14: {
    buka: [['', 'Buku catatan itu masih ada. Halaman terakhirnya masih sama.']],
    tgl: 'Desember 2026',
    halaman: [
      { judul: 'Yang sakit', isi: ['Kenapa bilangnya ke orang lain, bukan ke aku?', 'Aku jadi malu sama badanku sendiri.', 'Aku jadi benci lihat kaca.', 'Aku nggak sejelek itu.'] }, // kalimat terkunci dari bab 9
      { judul: 'Yang kulakukan', isi: ['Kamu bilang nggak mau, dan aku tetap minta.', 'Aku bilang putus, padahal maksudku jangan pergi.', 'Lukaku nggak bikin itu jadi benar.', 'Maaf. Aku bikin kamu sakit juga.'] }, // [FAKTA] isinya, [KARANG] kalimatnya
      { judul: 'Yang mau kubawa', isi: ['Aku capek, dan sekarang aku tahu karena apa.', 'Aku pernah sebahagia itu, dan itu beneran.', 'Aku mau belajar dari kesalahanku.'] } // [FAKTA] yang terakhir
    ],
    tutup: [['aku', 'Kali ini nggak ada yang kucoret.', 'netral']]
  },

  // Ending, disamakan dengan lagunya (audio/akhir.mp3). Angka = detik dalam potongan lagu itu.
  akhir: {
    lirik: [ // [mulai, selesai, baris]
      [23.2, 27.4, 'I\'ve been desperate, oh'],
      [27.6, 32.9, 'And profoundly afraid of being alone'],
      [33.1, 36.3, 'It\'s leading me to loving'],
      [36.5, 41.5, 'All the ones that are unlovable'],
      [44.7, 49.2, 'And I\'ve been hopeless, oh'],
      [49.4, 54.7, 'And profoundly afraid of being alone'],
      [54.9, 58.1, 'It\'s led me to loving'],
      [58.3, 63.2, 'All the ones that are unlovable']
    ],
    teks: [ // [KARANG]
      [3, 8, 'Hampir pagi. Aku keluar, naik motor.'],
      [12, 17.5, 'Jalannya sama. Boncengannya kosong.'],
      [90, 94.5, 'Badan ini masih membawaku pulang.'],
      [95, 99, 'Muka ini masih mukaku.']
    ],
    penutup: ['Kalau waktu bisa diulang, aku mau bicara lebih tenang.', 'Aku nggak mau kehilangan kamu.', '', 'Kamu nggak harus membalas.']
  }
};
