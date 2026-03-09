import { test, expect } from "../../api/fixtures/api.fixture";
import { ReportService } from "../../api/services/report.service";
import type { GetLocationBasedReportResponse, LocationBasedReportItem } from "../../api/dtos/report.dto";
import { reportTestData } from "./testData/api.testdata";

function assertLocationBasedReportResponse(body: GetLocationBasedReportResponse) {
  expect(Array.isArray(body)).toBeTruthy();
  expect(body.length).toBeGreaterThan(0);

  for (const item of body as LocationBasedReportItem[]) {
    expect(typeof item.Name).toBe("string");
    expect(item.Name.length).toBeGreaterThan(0);

    expect(typeof item.Vendor).toBe("string");
    expect(item.Vendor.length).toBeGreaterThan(0);

    expect(typeof item.Type).toBe("string");
    expect(item.Type.length).toBeGreaterThan(0);

    expect(typeof item.Model).toBe("string");
    expect(item.Model.length).toBeGreaterThan(0);
  }
}

test.describe("Report API", () => {
  test("getLocationBasedReport returns valid items for a location", async ({ api }) => {
    const report = new ReportService(api);
    assertLocationBasedReportResponse(await report.getLocationBasedReport(reportTestData.locationBasedReportLocation));
  });
});
