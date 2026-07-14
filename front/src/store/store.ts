import { create } from "zustand";
import type { Movie, User } from "../pages/admin/components/types";
import { persist } from "zustand/middleware";

type AuthState = {
  user: User | null;
  accessToken: string | null;
  setAuth: (user: User, token: string) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      setAuth: (user, token) => set({ user, accessToken: token }),
      logout: () => set({ user: null, accessToken: null }),
    }),
    {
      name: "cinepulse-auth",
    },
  ),
);

type MovieFilterState = {
  search: string;
  genreId: string | null;
  sortBy: "releaseDate" | "title" | "duration";
  setSearch: (val: string) => void;
  setGenre: (id: string | null) => void;
  setSortBy: (v: MovieFilterState["sortBy"]) => void;
  reset: () => void;
};

export const useMovieFilterStore = create<MovieFilterState>((set) => ({
  search: "",
  genreId: null,
  sortBy: "releaseDate",
  setSearch: (search) => set({ search }),
  setGenre: (genreId) => set({ genreId }),
  setSortBy: (sortBy) => set({ sortBy }),
  reset: () => set({ search: "", genreId: null, sortBy: "releaseDate" }),
}));

type MovieState = {
  selectedMovie: Movie | null;
  setSelectedMovie: (movie: Movie | null) => void;
};

export const useMovieStore = create<MovieState>((set) => ({
  selectedMovie: null,
  setSelectedMovie: (movie) => set({ selectedMovie: movie }),
}));
