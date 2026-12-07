import { describe, expect, it } from 'vitest';
import { NextRequest } from 'next/server';
import { GET, POST } from './route';

describe('auth/logout route', () => {
  it('redirects GET /auth/logout to /auth/login with Cache-Control: no-store', async () => {
    const req = new NextRequest('http://localhost/auth/logout', { method: 'GET' });
    const res = await GET(req);

    expect(res.status).toBe(303);
    expect(res.headers.get('location')).toBe('http://localhost/auth/login');
    expect(res.headers.get('cache-control')).toBe('no-store');
  });

  it('redirects POST /auth/logout to /auth/login with Cache-Control: no-store', async () => {
    const req = new NextRequest('http://localhost/auth/logout', { method: 'POST' });
    const res = await POST(req);

    expect(res.status).toBe(303);
    expect(res.headers.get('location')).toBe('http://localhost/auth/login');
    expect(res.headers.get('cache-control')).toBe('no-store');
  });
});
