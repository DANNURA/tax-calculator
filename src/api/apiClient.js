const apiBaseUrl =
  import.meta.env.VITE_API_URL ?? "http://localhost:5000/api";

export class ApiClientError extends Error {
  constructor(message, statusCode = null) {
    super(message);
    this.name = "ApiClientError";
    this.statusCode = statusCode;
  }
}

export const fetchJson = async (path, options = {}) => {
  let response;

  try {
    response = await fetch(`${apiBaseUrl}${path}`, options);
  } catch {
    throw new ApiClientError(
      "Network error. Please check that the backend server is running.",
    );
  }

  if (!response.ok) {
    let message = `Request failed: ${response.status}`;

    try {
      const errorPayload = await response.json();
      message = errorPayload.error ?? message;
    } catch {
      // Fall back to the default message if parsing fails.
    }

    throw new ApiClientError(message, response.status);
  }

  return response.json();
};
