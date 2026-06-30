import { generateId } from "../utils/formatters.js";
import { apiRequest, getStoredOrders, saveStoredOrders } from "./api.js";

export const orderService = {
  async createOrder(orderData) {
    return apiRequest(() => {
      const orders = getStoredOrders();
      const order = {
        id: generateId("ORD"),
        ...orderData,
        status: "placed",
        createdAt: new Date().toISOString(),
      };
      orders.unshift(order);
      saveStoredOrders(orders);
      return order;
    });
  },

  async getOrders(userId) {
    return apiRequest(() => {
      const orders = getStoredOrders();
      return orders.filter((o) => o.userId === userId);
    });
  },

  async getById(orderId) {
    return apiRequest(() => {
      const orders = getStoredOrders();
      return orders.find((o) => o.id === orderId) ?? null;
    });
  },
};
