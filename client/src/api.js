export async function request(path = '', method = 'GET', body) {
  const res = await fetch(`/api/applications${path}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  });
  if (res.status === 204) return null;
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) throw new Error(data?.error || 'Cannot reach the server');
  return data;
}
