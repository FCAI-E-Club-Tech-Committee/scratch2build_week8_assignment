const BASE_URL = "http://localhost:5000/api";

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `HTTP ${res.status}`);
  }
  return data;
}

export const apiService = {
  getAll: (resource) => request(`/${resource}`),
  create: (resource, body) =>
    request(`/${resource}`, {
      method: "POST",
      body: JSON.stringify(body),
    }),
  update: (resource, id, body) =>
    request(`/${resource}/${id}`, {
      method: "PUT",
      body: JSON.stringify(body),
    }),
  remove: (resource, id) =>
    request(`/${resource}/${id}`, {
      method: "DELETE",
    }),
};
