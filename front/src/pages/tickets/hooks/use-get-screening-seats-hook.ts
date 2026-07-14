import { useQuery } from "@tanstack/react-query";
import { api } from "../../../lib/api";

type SeatStatus = "AVAILABLE" | "RESERVED" | "SOLD";

export type ScreeningSeat = {
  id: number;
  row: number;
  number: number;
  type: string;
  price: number;
  status: SeatStatus;
};

export type ScreeningSeatsPayload = {
  screeningId: number;
  movieId: number;
  hallId: number;
  startTime: string;
  endTime: string;
  seats: ScreeningSeat[];
};

const getScreeningSeats = async (id: number) => {
  const response = await api.get<ScreeningSeatsPayload>(
    `/screenings/${id}/seats`,
  );
  return response.data;
};

export const useGetScreeningSeatsHook = (screeningId: number | null) =>
  useQuery({
    queryKey: ["screeningSeats", screeningId],
    queryFn: () => getScreeningSeats(screeningId as number),
    enabled: screeningId !== null,
    refetchOnWindowFocus: false,
  });
