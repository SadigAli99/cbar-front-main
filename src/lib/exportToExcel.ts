import { saveAs } from 'file-saver';
import * as XLSX from 'xlsx';

export const exportToExcel = <T extends object>(jsonData: T[], fileName: string): void => {
  const worksheet = XLSX.utils.json_to_sheet(jsonData);

  const workbook: XLSX.WorkBook = {
    Sheets: { data: worksheet },
    SheetNames: ['data'],
  };

  const excelBuffer = XLSX.write(workbook, {
    bookType: 'xlsx',
    type: 'array',
  }) as ArrayBuffer; // ✔ type-cast

  const file = new Blob([excelBuffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8',
  });

  saveAs(file, `${fileName}.xlsx`);
};
