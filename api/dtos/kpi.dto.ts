export type KpiChartItem = {
  objectName: string;
  percentageOfFaultyObject: number;
  tooltipText: string;
  domainNo: number | null;
  reportNo: number | null;
};

export type KpiChartsResponse = {
  generalChartArray: KpiChartItem[];
};

export type GetAllVendorAChartsResponse = KpiChartsResponse;
export type GetAllVendorBChartsResponse = KpiChartsResponse;
