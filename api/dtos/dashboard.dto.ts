export type DashboardModel = {
  key: string;
  value: string;
  type: string;
  vertex: string;
  displayOrder: number;
  hasTopology: boolean;
  hasDetail: boolean;
};

export type DashboardGroup = {
  domainType: string;
  displayOrder: number;
  dashboardModels: DashboardModel[];
};