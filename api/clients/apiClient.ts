import { APIRequestContext, APIResponse, expect } from "@playwright/test";

export class ApiClient {
  constructor(
    private readonly request: APIRequestContext,
    private readonly defaultHeaders: Record<string, string> = {},
  ) {}

  async get(url: string, options?: { headers?: Record<string, string> }) {
    const res = await this.request.get(url, {
      headers: { ...this.defaultHeaders, ...(options?.headers ?? {}) },
    });
    return this.assertOk(res);
  }

  async post<T>(url: string, body?: T, options?: { headers?: Record<string, string> }) {
    const res = await this.request.post(url, {
      data: body,
      headers: { ...this.defaultHeaders, ...(options?.headers ?? {}) },
    });
    return this.assertOk(res);
  }

  async put<T>(url: string, body?: T, options?: { headers?: Record<string, string> }) {
    const res = await this.request.put(url, {
      data: body,
      headers: { ...this.defaultHeaders, ...(options?.headers ?? {}) },
    });
    return this.assertOk(res);
  }

  async delete(url: string, options?: { headers?: Record<string, string> }) {
    const res = await this.request.delete(url, {
      headers: { ...this.defaultHeaders, ...(options?.headers ?? {}) },
    });
    return this.assertOk(res);
  }

  private async assertOk(res: APIResponse) {
    expect(
      res.ok(),
      `HTTP ${res.status()} - ${res.url()}\n${await res.text()}`,
    ).toBeTruthy();
    return res;
  }
}