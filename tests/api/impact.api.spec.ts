import { test, expect } from "../../api/fixtures/api.fixture";
import { ImpactService } from "../../api/services/impact.service";
import type { GetImpactedDataResponseMinimal } from "../../api/dtos/impact.dto";
import { impactTestData } from "./testData/api.testdata";

test.describe("Impact API", () => {
  test("POST /api/v1/impact/getImpactedData returns 200", async ({ api }) => {
    const impact = new ImpactService(api);

    const res = await impact.getImpactedData(impactTestData);

    expect(res.status(), await res.text()).toBe(200);

    const contentType = res.headers()["content-type"] ?? "";
    expect(contentType).toContain("application/json");

    const body = (await res.json()) as GetImpactedDataResponseMinimal;
    expect(body).toBeTruthy();
    expect(Array.isArray(body.impactedDomainList)).toBeTruthy();
  });
});