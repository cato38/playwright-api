import { ApiClient } from "../clients/apiClient";
import type { DashboardGroup } from "../dtos/dashboard.dto";

export class DashboardService {
  constructor(private readonly api: ApiClient) {}

  async getDashboard(keyword: string): Promise<DashboardGroup[]> {
    const url = `/api/v1/dashboard/get?keyword=${encodeURIComponent(keyword)}`;
    const res = await this.api.get(url);
    return await res.json();
  }
}