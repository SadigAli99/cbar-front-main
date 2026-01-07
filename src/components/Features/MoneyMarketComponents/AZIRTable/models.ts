export interface AZIRItemInterface {
  id: number;
  date: string;
  rate: number;
  volume: number;
  count: number;
}

export interface AZIRTableInterface {
  tableData: AZIRItemInterface[];
  fileUrl: string;
}
