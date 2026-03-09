import type { APIResponse } from "@playwright/test";
import { ApiClient } from "../clients/apiClient";
import type { GetImpactedDataRequest } from "../dtos/impact.dto";

export class ImpactService {
  constructor(private readonly api: ApiClient) {}

  getImpactedData(payload: GetImpactedDataRequest): Promise<APIResponse> {
    return this.api.post("/api/v1/impact/getImpactedData", payload);
  }
}