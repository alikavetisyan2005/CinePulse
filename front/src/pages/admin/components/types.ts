export type Movie = {
    id: number,
    title: string,
    duration: number,
    description: string,
    releaseDate: string,
    ratingAvg: number,
    posterUrl: string,
    trailerUrl: string,
    createdAt: string,
    language: string,
    country: string,
}

export type User = {
    id: number
    name: string,
    email: string,
    password: string,
    avatarUrl: string,
    createdAt: string,
    role?: "ADMIN" | "USER"
}
export type Cinema = {
    id: number,
    name: string,
    logoUrl: string,
    address: string,
    phone: string
}
export type Hall = {
  id: number;
  name: string;
  cinemaId: number;
  capacity: number;
};

export type Screening = {
  id: number;
  movie: Movie;
  hall: Hall & { cinema: Cinema };
  startTime: string;
  endTime: string;
};
