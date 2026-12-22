import { APIRequestContext } from '@playwright/test';
import { UserData } from './data';

/**
 * The site returns HTTP 200 for every API call and sends JSON as text/html (defects #14, #15).
 * The real result is the JSON field responseCode, so every helper parses the body itself.
 */
export interface ApiResult {
  httpStatus: number;
  contentType: string;
  responseCode?: number;
  message?: string;
  raw: string;
  json?: any;
}

async function toResult(res: { status(): number; headers(): Record<string, string>; text(): Promise<string> }): Promise<ApiResult> {
  const raw = await res.text();
  let json: any;
  try {
    json = JSON.parse(raw);
  } catch {
    json = undefined;
  }
  return {
    httpStatus: res.status(),
    contentType: res.headers()['content-type'] ?? '',
    responseCode: json?.responseCode,
    message: json?.message,
    raw,
    json,
  };
}

/** API 7: POST /api/verifyLogin */
export async function verifyLogin(api: APIRequestContext, email: string, password: string): Promise<ApiResult> {
  return toResult(await api.post('/api/verifyLogin', { form: { email, password } }));
}

/** API 11: POST /api/createAccount (17 fields) */
export async function createAccount(api: APIRequestContext, user: UserData): Promise<ApiResult> {
  return toResult(await api.post('/api/createAccount', { form: { ...user } }));
}

/** API 12: DELETE /api/deleteAccount. Use only for accounts the test created itself. */
export async function deleteAccount(api: APIRequestContext, email: string, password: string): Promise<ApiResult> {
  return toResult(await api.delete('/api/deleteAccount', { form: { email, password } }));
}

/** API 13: PUT /api/updateAccount */
export async function updateAccount(api: APIRequestContext, user: UserData): Promise<ApiResult> {
  return toResult(await api.put('/api/updateAccount', { form: { ...user } }));
}

/** API 14: GET /api/getUserDetailByEmail */
export async function getUserDetailByEmail(api: APIRequestContext, email: string): Promise<ApiResult> {
  return toResult(await api.get('/api/getUserDetailByEmail', { params: { email } }));
}
