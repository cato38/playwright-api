import { test, expect } from "../../api/fixtures/api.fixture";
import { DashboardService } from "../../api/services/dashboard.service";
import type { DashboardGroup } from "../../api/dtos/dashboard.dto";
import { searchTestData } from "./testData/api.testdata";

test("GET /api/v1/dashboard/get returns expected structure for keyword", async ({
  api,
}) => {
  const dashboard = new DashboardService(api);

  const body = await dashboard.getDashboard(searchTestData.keyword);

  expect(Array.isArray(body)).toBeTruthy();
  expect(body.length).toBeGreaterThan(0);

  for (const group of body as DashboardGroup[]) {
    expect(typeof group.domainType).toBe("string");
    expect(typeof group.displayOrder).toBe("number");
    expect(Array.isArray(group.dashboardModels)).toBeTruthy();

    for (const m of group.dashboardModels) {
      expect(typeof m.key).toBe("string");
      expect(typeof m.value).toBe("string");
      expect(typeof m.type).toBe("string");
      expect(typeof m.vertex).toBe("string");
      expect(typeof m.displayOrder).toBe("number");
      expect(typeof m.hasTopology).toBe("boolean");
      expect(typeof m.hasDetail).toBe("boolean");
    }
  }

  const flattenedKeys = body.flatMap((g) =>
    g.dashboardModels.map((x) => x.key),
  );
  expect(flattenedKeys).toContain(searchTestData.expectedKey);
});
