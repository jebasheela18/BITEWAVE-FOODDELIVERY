import { mockUsers } from "../data/mockData.js";
import { ApiError, apiRequest } from "./api.js";

export const authService = {
  async login(email, password) {
    return apiRequest(() => {
      const user = mockUsers.find((u) => u.email === email && u.password === password);
      if (!user) throw new ApiError("Invalid email or password", 401);
      const { password: _, ...safeUser } = user;
      return safeUser;
    });
  },

  async signup({ name, email, password }) {
    return apiRequest(() => {
      if (mockUsers.some((u) => u.email === email)) {
        throw new ApiError("Email already registered", 409);
      }
      const newUser = {
        id: `u${Date.now()}`,
        name,
        email,
        password,
        role: "customer",
        phone: "",
        addresses: [],
        paymentMethods: [],
      };
      mockUsers.push(newUser);
      const { password: _, ...safeUser } = newUser;
      return safeUser;
    });
  },
};
