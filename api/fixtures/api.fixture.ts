import { test as base } from "@playwright/test";
import { ApiClient } from "../clients/apiClient";
import { API_TOKEN } from "../../api/config/apiToken";

type ApiFixtures = { api: ApiClient };

export const test = base.extend<ApiFixtures>({
  api: async ({ request }, use) => {
    const headers: Record<string, string> = {
      accept: "application/json",
      Authorization: `Bearer ${API_TOKEN}`, // <-- token added here
    };

    const api = new ApiClient(request, headers);
    await use(api);
  },
});

export { expect } from "@playwright/test";