// Calls the server functions in api/
export async function callApi(path, { body, token } = {}) {
  let res;
  try {
    res = await fetch(`/api/${path}`, {
      method: body || token ? "POST" : "GET",
      headers: {
        ...(body && { "Content-Type": "application/json" }),
        ...(token && { Authorization: `Bearer ${token}` })
      },
      body: body && JSON.stringify(body)
    });
  } catch {
    throw new Error("No connection. Please check your internet and try again.");
  }
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) throw new Error(data?.error || "Something went wrong. Please try again or message us on WhatsApp.");
  return data;
}
