export interface CashCirculationNominals {
  '1': number;
  '5': number;
  '10': number;
  '20': number;
  '50': number;
  '100': number;
  '200': number;
}

export interface CashCirculationYear {
  id: number;
  year: number;
  nominals: CashCirculationNominals;
}
