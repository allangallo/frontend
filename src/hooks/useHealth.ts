import apiClient from "@/lib/axiosClient";
import { useQuery } from "@tanstack/react-query";

export const useHealth = () => {
  return useQuery({
    queryKey: ["health"],
    queryFn: async () => {
      const { data } = await apiClient.get("/health");
      return data;
    },
  });
};
