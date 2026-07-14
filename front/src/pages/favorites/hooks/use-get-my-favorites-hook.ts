import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../../../lib/api";
import { toast } from "react-toastify";
import type { AxiosError } from "axios";

export type FavoriteEntry = {
  userId: number;
  movieId: number;
  createdAt: string;
  movie: {
    id: number;
    title: string;
    posterUrl: string;
  };
};

export const getMyFavorites = async () => {
  const { data } = await api.get<{ message: string; favorites: FavoriteEntry[] }>(
    "/users/me/favorites"
  );
  return data.favorites;
};

export const addToFavorites = async (movieId: number) => {
  const { data } = await api.post<{ message: string; item: FavoriteEntry }>(
    `/users/me/favorites/${movieId}`
  );
  return data.item;
};

export const removeFromFavorites = async (movieId: number): Promise<null> => {
  await api.delete(`/users/me/favorites/${movieId}`);
  return null;
};

type ToggleFavoriteInput = {
  movieId: number;
  isFavorite: boolean;
  movie?: { id: number; title: string; posterUrl: string };
};

export const useFavoriteToggle = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ movieId, isFavorite }: ToggleFavoriteInput) =>
      isFavorite ? removeFromFavorites(movieId) : addToFavorites(movieId),

    onMutate: async ({ movieId, isFavorite, movie }: ToggleFavoriteInput) => {
      await queryClient.cancelQueries({ queryKey: ["my-favorites"] });
      const previous = queryClient.getQueryData<FavoriteEntry[]>(["my-favorites"]);

      queryClient.setQueryData<FavoriteEntry[]>(["my-favorites"], (old = []) => {
        if (isFavorite) {
          // Removing — drop it from the cache immediately.
          return old.filter((e) => e.movieId !== movieId);
        }

        if (!movie) return old; // no movie data provided, nothing to optimistically add

        const alreadyThere = old.some((e) => e.movieId === movieId);
        if (alreadyThere) return old;

        const optimisticEntry: FavoriteEntry = {
          userId: -1, // placeholder, unused for rendering
          movieId,
          createdAt: new Date().toISOString(),
          movie,
        };

        return [optimisticEntry, ...old];
      });

      return { previous };
    },

    onSuccess: (_data, { isFavorite }) => {
      toast.success(
        isFavorite
          ? "Movie removed from favorites"
          : "Movie added to favorites"
      );
    },

    onError: (
      err: AxiosError<{ message?: string }>,
      _vars,
      context
    ) => {
      if (context?.previous) {
        queryClient.setQueryData(["my-favorites"], context.previous);
      }
      toast.error(
        err.response?.data?.message ||
          "Something went wrong, please try again later"
      );
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["my-favorites"] });
    },
  });
};