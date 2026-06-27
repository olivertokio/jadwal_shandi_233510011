export type Course = {
  id: string;
  kode: string;
  nama: string;
  sks: number;
  dosen: string;
};

export type Meeting = {
  id: string;
  mataKuliah: string;
  pertemuan: number;
  topik: string;
  tanggal: string;
};

export type Schedule = {
  id: string;
  mataKuliah: string;
  ruangan: string;
  jam: string;
};

export type ScheduleSection = {
  title: string;
  data: Schedule[];
};

export const mataKuliahData: Course[] = [
  {
    id: 'mk-001',
    kode: 'BD-VIC',
    nama: 'Big Data',
    sks: 3,
    dosen: 'Dr. Ir. Evizal, S.T., M.Eng',
  },
  {
    id: 'mk-002',
    kode: 'PM-VIE',
    nama: 'Pemrograman Mobile',
    sks: 3,
    dosen: 'M. Rizki Fadhilah, S.T., M.Eng',
  },
  {
    id: 'mk-003',
    kode: 'RS-VIE',
    nama: 'Routing & Switching',
    sks: 3,
    dosen: 'Ir. Apri Siswanto, S.Kom., M.Kom., Ph.D',
  },
  {
    id: 'mk-004',
    kode: 'NLP-VIA',
    nama: 'Natural Language Processing',
    sks: 3,
    dosen: 'Dr. Arbi Haza Nasution, B.IT.(Hons), M.IT',
  },
  {
    id: 'mk-005',
    kode: 'IPPL-VID',
    nama: 'Implementasi dan Pengujian Perangkat Lunak',
    sks: 3,
    dosen: 'Dr. Akmar Efendi, S.Kom., M.Kom',
  },
  {
    id: 'mk-006',
    kode: 'ML-VIE',
    nama: 'Machine Learning',
    sks: 3,
    dosen: 'Mutia Fadhilla, S.ST., M.Sc',
  },
];

export const pertemuanData: Meeting[] = [
  {
    id: 'pt-001',
    mataKuliah: 'Big Data',
    pertemuan: 1,
    topik: 'Pengantar Big Data dan Ekosistem Data',
    tanggal: 'Senin, 07.00',
  },
  {
    id: 'pt-002',
    mataKuliah: 'Pemrograman Mobile',
    pertemuan: 1,
    topik: 'Praktikum Dasar Pengembangan Mobile',
    tanggal: 'Senin, 09.00',
  },
  {
    id: 'pt-003',
    mataKuliah: 'Pemrograman Mobile',
    pertemuan: 1,
    topik: 'Teori Pemrograman Mobile',
    tanggal: 'Senin, 13.00',
  },
  {
    id: 'pt-004',
    mataKuliah: 'Routing & Switching',
    pertemuan: 1,
    topik: 'Praktikum Konfigurasi Dasar Jaringan',
    tanggal: 'Selasa, 09.00',
  },
  {
    id: 'pt-005',
    mataKuliah: 'Natural Language Processing',
    pertemuan: 1,
    topik: 'Pengantar Natural Language Processing',
    tanggal: 'Selasa, 10.30',
  },
  {
    id: 'pt-006',
    mataKuliah: 'Big Data',
    pertemuan: 1,
    topik: 'Praktikum Pemrosesan Data Skala Besar',
    tanggal: 'Selasa, 13.00',
  },
  {
    id: 'pt-007',
    mataKuliah: 'Routing & Switching',
    pertemuan: 1,
    topik: 'Teori Routing dan Switching',
    tanggal: 'Selasa, 14.45',
  },
  {
    id: 'pt-008',
    mataKuliah: 'Implementasi dan Pengujian Perangkat Lunak',
    pertemuan: 1,
    topik: 'Strategi Implementasi dan Pengujian',
    tanggal: 'Rabu, 08.45',
  },
  {
    id: 'pt-009',
    mataKuliah: 'Machine Learning',
    pertemuan: 1,
    topik: 'Pengantar Machine Learning',
    tanggal: 'Rabu, 13.00',
  },
  {
    id: 'pt-010',
    mataKuliah: 'Machine Learning',
    pertemuan: 1,
    topik: 'Praktikum Model Machine Learning',
    tanggal: 'Kamis, 14.00',
  },
  {
    id: 'pt-011',
    mataKuliah: 'Natural Language Processing',
    pertemuan: 1,
    topik: 'Praktikum Pemrosesan Teks',
    tanggal: 'Jumat, 10.00',
  },
];

export const jadwalMingguanData: ScheduleSection[] = [
  {
    title: 'Senin',
    data: [
      {
        id: 'jw-001',
        mataKuliah: 'Big Data',
        ruangan: '3C.2.06 - TEKNIK C',
        jam: '07:00 - 08:40',
      },
      {
        id: 'jw-002',
        mataKuliah: 'Pemrograman Mobile',
        ruangan: 'Mobile Lab - TEKNIK D',
        jam: '09:00 - 10:00',
      },
      {
        id: 'jw-003',
        mataKuliah: 'Pemrograman Mobile',
        ruangan: '3C.2.05 - TEKNIK C',
        jam: '13:00 - 14:40',
      },
    ],
  },
  {
    title: 'Selasa',
    data: [
      {
        id: 'jw-004',
        mataKuliah: 'Routing & Switching',
        ruangan: 'Network Computer LAB - TEKNIK C',
        jam: '09:00 - 10:00',
      },
      {
        id: 'jw-005',
        mataKuliah: 'Natural Language Processing',
        ruangan: '3C.1.04 - TEKNIK C',
        jam: '10:30 - 12:10',
      },
      {
        id: 'jw-006',
        mataKuliah: 'Big Data',
        ruangan: 'AI LAB - TEKNIK D',
        jam: '13:00 - 14:00',
      },
      {
        id: 'jw-007',
        mataKuliah: 'Routing & Switching',
        ruangan: '3C.2.08 - TEKNIK C',
        jam: '14:45 - 16:25',
      },
    ],
  },
  {
    title: 'Rabu',
    data: [
      {
        id: 'jw-008',
        mataKuliah: 'Implementasi dan Pengujian Perangkat Lunak',
        ruangan: '3C.2.06 - TEKNIK C',
        jam: '08:45 - 11:15',
      },
      {
        id: 'jw-009',
        mataKuliah: 'Machine Learning',
        ruangan: '3C.1.03 - TEKNIK C',
        jam: '13:00 - 14:40',
      },
    ],
  },
  {
    title: 'Kamis',
    data: [
      {
        id: 'jw-010',
        mataKuliah: 'Machine Learning',
        ruangan: 'AI LAB - TEKNIK D',
        jam: '14:00 - 15:00',
      },
    ],
  },
  {
    title: 'Jumat',
    data: [
      {
        id: 'jw-011',
        mataKuliah: 'Natural Language Processing',
        ruangan: 'AI LAB - TEKNIK D',
        jam: '10:00 - 11:00',
      },
    ],
  },
];
