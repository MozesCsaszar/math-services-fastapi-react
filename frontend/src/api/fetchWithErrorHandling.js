import { toast } from "react-toastify";

export async function fetchWithErrorHandling(url, options = {}) {
  try {
    const response = await fetch(url, options);

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      const message = data.detail || response.statusText || "Unknown error";

      if (response.status === 401) {
        toast.error("Session expired. Please log in again.");
      } else if (response.status === 403) {
        toast.error("You don't have permission to perform this action.");
      } else {
        toast.error(response.status);
      }
      throw new Error(message);
    }

    return await response.json();
  } catch (error) {
    toast.error(
      "Network error: Make sure you have an internet connection. If the problem persists, please try again later."
    );
    throw error;
  }
}
