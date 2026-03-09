import { test, expect } from "../../api/fixtures/api.fixture";
import { KpiService } from "../../api/services/kpi.service";
import type { KpiChartsResponse, KpiChartItem } from "../../api/dtos/kpi.dto";

function assertChartResponse(body: KpiChartsResponse) {
  expect(Array.isArray(body.generalChartArray)).toBeTruthy();
  expect(body.generalChartArray.length).toBeGreaterThan(0);
  

  for (const item of body.generalChartArray as KpiChartItem[]) {
    expect(typeof item.objectName).toBe("string");
    expect(item.objectName.length).toBeGreaterThan(0);
    expect(typeof item.percentageOfFaultyObject).toBe("number");
    expect(typeof item.tooltipText).toBe("string");
    expect(item.domainNo === null || typeof item.domainNo === "number").toBeTruthy();
    expect(item.reportNo === null || typeof item.reportNo === "number").toBeTruthy();
  }
}

test.describe("KPI API", () => {
  test("VendorACharts returns valid chart data", async ({ api }) => {
    const kpi = new KpiService(api);
    assertChartResponse(await kpi.getAllVendorACharts());
  });

  test("VendorBCharts returns valid chart data", async ({ api }) => {
    const kpi = new KpiService(api);
    assertChartResponse(await kpi.getAllVendorBCharts());
  });
});
