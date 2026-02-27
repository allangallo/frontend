import { userApi } from "@/features/users/api";
import { useQuery } from "@tanstack/react-query";

export const useUsers = () => {
  return useQuery({
    queryKey: ["users"],

    queryFn: userApi.getUsers,
  });
};
