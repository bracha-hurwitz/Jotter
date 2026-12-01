const BASE_URL = "http://localhost:3000";

const cache = new Map();

export class ApiError extends Error {}

async function request(path, options) {
  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, options);
  } catch {
    throw new ApiError("Can't reach the server. Make sure json-server is running on port 3000.");
  }
  if (!response.ok) {
    throw new ApiError(`The server answered with an error (${response.status}).`);
  }
  return response.json();
}

function buildQuery(params) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== "") query.append(key, value);
  });
  const text = query.toString();
  return text ? `?${text}` : "";
}

export async function getList(resource, params = {}) {
  const path = `/${resource}${buildQuery(params)}`;
  if (cache.has(path)) return cache.get(path);
  const data = await request(path);
  cache.set(path, data);
  return data;
}

async function change(path, method, body) {
  const data = await request(path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  cache.clear();
  return data;
}

export const createItem = (resource, data) => change(`/${resource}`, "POST", data);

export const updateItem = (resource, id, changes) => change(`/${resource}/${id}`, "PATCH", changes);

export const deleteItem = (resource, id, dependent) =>
  change(`/${resource}/${id}${dependent ? `?_dependent=${dependent}` : ""}`, "DELETE");
