import { useQuery } from "@tanstack/react-query";
import { api } from "../../../../../lib/api";

type Seat = {
  id: number;
  hallId: number;
  row: number;
  number: number;
  type: string;
};

const getHallSeats = async (hallId: number) => {
  const response = await api.get<Seat[]>(`/cinemas/halls/${hallId}/seats`);
  return response.data;
};

export const useGetHallSeatsHook = (hallId: number | null) =>
  useQuery({
    queryKey: ["hallSeats", hallId],
    queryFn: () => getHallSeats(hallId as number),
    enabled: hallId !== null && hallId > 0,
    refetchOnWindowFocus: false,
  });
