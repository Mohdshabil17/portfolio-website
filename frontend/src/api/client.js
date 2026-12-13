// Read the backend API URL from Vite's environment variables (fallback only in dev)
const API_BASE_URL = (
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? "http://localhost:8000" : "")
).replace(/\/$/, "");

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Helper that retries network/server failures up to 2 times (1.5s apart).
 */
async function fetchWithRetry(url, options = {}, retries = 2, delayMs = 1500) {
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      const response = await fetch(url, options);
      // Retry only on 5xx server errors; return 4xx responses immediately
      if (response.status >= 500 && attempt < retries) {
        await wait(delayMs);
        continue;
      }
      return response;
    } catch {
      if (attempt < retries) {
        await wait(delayMs);
        continue;
      }
      throw new Error("Could not reach the server");
    }
  }
  throw new Error("Could not reach the server");
}

/**
 * Fetch all portfolio projects from FastAPI (GET /projects).
 */
export async function fetchProjects() {
  const response = await fetchWithRetry(`${API_BASE_URL}/projects`);
  if (!response.ok) {
    throw new Error("Could not reach the server");
  }
  return response.json();
}

/**
 * Fetch a single project by id from FastAPI (GET /projects/{id}).
 */
export async function fetchProjectById(id) {
  const response = await fetchWithRetry(`${API_BASE_URL}/projects/${id}`);
  if (response.status === 404) {
    throw new Error("Project not found");
  }
  if (!response.ok) {
    throw new Error("Could not reach the server");
  }
  return response.json();
}

/**
 * Send a contact form submission to FastAPI (POST /contact).
 */
export async function sendContactMessage(payload) {
  const response = await fetchWithRetry(`${API_BASE_URL}/contact`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    // FastAPI / Pydantic returns validation errors in data.detail
    const errorDetail = Array.isArray(data.detail)
      ? data.detail.map((err) => err.msg).join(", ")
      : data.detail || "Failed to send message. Please check your inputs.";
    throw new Error(errorDetail);
  }

  return data;
}
