const API_BASE_URL = import.meta.env.PROD
  ? "/api"
  : import.meta.env.VITE_API_BASE_URL || "http://localhost:3001/api";

const FAILED = "The request didn't go through. Try again, or call us.";

export async function sendBookingRequest(booking) {
  try {
    const response = await fetch(`${API_BASE_URL}/booking`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(booking),
    });
    const result = await response.json().catch(() => ({}));

    return response.ok
      ? { success: true }
      : { success: false, message: result.message || FAILED };
  } catch (error) {
    console.error("Booking request failed:", error);
    return { success: false, message: FAILED };
  }
}
