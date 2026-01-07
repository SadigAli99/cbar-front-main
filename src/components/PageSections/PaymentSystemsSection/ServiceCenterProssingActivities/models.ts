export interface ServiceProssingInterface {
  serviceCenters: {
    id: number;
    title: string;
    description: string;
  }[];
  prossingActivities: {
    text: string;
  };
}
