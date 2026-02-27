import apiClient from "@/lib/axiosClient";
import type { User } from "@/types/User";

export const userApi = {
  getUsers: async (): Promise<Array<User>> => {
    const { data } = await apiClient.get("/users");
    return data;
  },
};
