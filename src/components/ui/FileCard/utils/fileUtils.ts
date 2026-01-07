import { StaticImageData } from 'next/image';

import wordCover from '@/assets/images/docCover.png'; // 🆕 word üçün şəkil əlavə et
import excelCover from '@/assets/images/excelCover.png';
import pdfCover from '@/assets/images/pdfCover.png';
import rarCover from '@/assets/images/rarCover.png';
import xmlCover from '@/assets/images/xmlCover.png';
import zipCover from '@/assets/images/zipCover.png';

// Excel uzantıları
const excelTypes = ['xls', 'xlsx', 'xlsm', 'xlsb'] as const;
type ExcelExt = (typeof excelTypes)[number];

// Word uzantıları
const wordTypes = ['doc', 'docx'] as const;
type WordExt = (typeof wordTypes)[number];

export const getCoverImage = (type: string): StaticImageData => {
  const lower = type?.toLowerCase?.() ?? '';

  if (excelTypes.includes(lower as ExcelExt)) return excelCover;
  if (wordTypes.includes(lower as WordExt)) return wordCover;

  switch (lower) {
    case 'pdf':
      return pdfCover;
    case 'xml':
      return xmlCover;
    case 'zip':
      return zipCover;
    case 'rar':
      return rarCover;
    default:
      return pdfCover;
  }
};

export const getFileClass = (type: string): string => {
  const lower = type?.toLowerCase?.() ?? '';

  if (excelTypes.includes(lower as ExcelExt)) return 'file-excel';
  if (wordTypes.includes(lower as WordExt)) return 'file-word';

  switch (lower) {
    case 'pdf':
      return 'file-pdf';
    case 'xml':
      return 'file-xml';
    case 'zip':
      return 'file-zip';
    case 'rar':
      return 'file-rar';
    default:
      return 'file-pdf';
  }
};
