import { getEnergyStats } from "@/lib/api/api";
import { useQuery } from "@tanstack/react-query";

export function useEnergyStats() {
  return useQuery({
    queryKey: ["energy-stats"],
    queryFn: getEnergyStats,
    retry: 1,
  });
}
