import { ApiClient } from "../clients/apiClient";
import type { GetAllVendorAChartsResponse, GetAllVendorBChartsResponse } from "../dtos/kpi.dto";

export class KpiService {
  constructor(private readonly api: ApiClient) {}

  async getAllVendorACharts(): Promise<GetAllVendorAChartsResponse> {
    const res = await this.api.get("/api/v1/kpi/getAllVendorACharts");
    return res.json() as Promise<GetAllVendorAChartsResponse>;
  }

  async getAllVendorBCharts(): Promise<GetAllVendorBChartsResponse> {
    const res = await this.api.get("/api/v1/kpi/getAllVendorBCharts");
    return res.json() as Promise<GetAllVendorBChartsResponse>;
  }
}
