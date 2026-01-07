export interface InfoTableInterface {
  id: number;
  category: string;
  content: string;
  frequency: string;
  deadline: string;
}

export interface InfoScheduleInterface {
  tableData: InfoTableInterface[];
  graphicTable: string;
}
export interface InfoScheduleProps {
  data: InfoScheduleInterface;
  pageTitle: string;
  titleHome: string;
}
