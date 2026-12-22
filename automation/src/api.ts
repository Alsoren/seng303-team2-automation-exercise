import { APIRequestContext } from '@playwright/test';
import { UserData } from './data';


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


export async function verifyLogin(api: APIRequestContext, email: string, password: string): Promise<ApiResult> {
  return toResult(await api.post('/api/verifyLogin', { form: { email, password } }));
}


export async function createAccount(api: APIRequestContext, user: UserData): Promise<ApiResult> {
  return toResult(await api.post('/api/createAccount', { form: { ...user } }));
}


export async function deleteAccount(api: APIRequestContext, email: string, password: string): Promise<ApiResult> {
  return toResult(await api.delete('/api/deleteAccount', { form: { email, password } }));
}


export async function updateAccount(api: APIRequestContext, user: UserData): Promise<ApiResult> {
  return toResult(await api.put('/api/updateAccount', { form: { ...user } }));
}


export async function getUserDetailByEmail(api: APIRequestContext, email: string): Promise<ApiResult> {
  return toResult(await api.get('/api/getUserDetailByEmail', { params: { email } }));
}
