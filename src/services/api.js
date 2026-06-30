const DEFAULT_DELAY = 400;

export class ApiError extends Error {
  constructor(message, status = 500) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export async function apiRequest(fn, { delay = DEFAULT_DELAY, errorMessage = "Something went wrong" } = {}) {
  await new Promise((resolve) => setTimeout(resolve, delay));
  try {
    return await fn();
  } catch (error) {
    throw error instanceof ApiError ? error : new ApiError(errorMessage);
  }
}

export function getStoredOrders() {
  try {
    return JSON.parse(localStorage.getItem("paint-orders") ?? "[]");
  } catch {
    return [];
  }
}

export function saveStoredOrders(orders) {
  localStorage.setItem("paint-orders", JSON.stringify(orders));
}
