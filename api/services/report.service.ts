import { ApiClient } from "../clients/apiClient";
import type { GetLocationBasedReportResponse } from "../dtos/report.dto";

export class ReportService {
  constructor(private readonly api: ApiClient) {}

  async getLocationBasedReport(location: string): Promise<GetLocationBasedReportResponse> {
    const res = await this.api.get(
      `/api/v1/report/general/getLocationBasedReport?location=${location}`,
    );
    return res.json() as Promise<GetLocationBasedReportResponse>;
  }
}
