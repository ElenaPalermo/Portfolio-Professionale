// ============================================================
//  РАЗДЕЛ EDUCATION
//  Порядок в массиве = порядок на странице (сначала новые).
//  certificateUrl: null → кнопки сертификата нет.
//  Чтобы добавить сертификат: положите PDF в public/certificates/
//  и укажите certificateUrl: '/certificates/имя-файла.pdf'.
//  Пустой массив items скрывает весь раздел.
// ============================================================

export const educationSection = {
  title: 'Education',
  labels: {
    certificate: 'View Certificate',
  },
}

export const education = [
  {
    id: 'itproger-python',
    title: 'Diploma — Profession Python Developer',
    school: 'itProger',
    schoolType: 'Online School of Programming',
    period: '23 Sep 2026 – 02 Dec 2026',
    description: 'Professional training programme completed with a final project defence.',
    certificateUrl: null,
  },
  {
    id: 'itproger-javascript',
    title: 'Diploma — Profession JavaScript Developer',
    school: 'itProger',
    schoolType: 'Online School of Programming',
    period: '23 Jul 2026 – 23 Sep 2026',
    description: 'Professional training programme completed with a final project defence.',
    certificateUrl: null,
  },
  {
    id: 'itmo',
    title: 'Bachelor’s Degree in Computer Science and Programming',
    school: 'ITMO University',
    schoolType: 'Faculty of Information Technologies and Programming (FITiP), Saint Petersburg',
    period: 'Sep 2016 – Jun 2019',
    description: null,
    certificateUrl: null,
  },
]
