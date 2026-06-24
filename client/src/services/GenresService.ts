import { type Genre } from "../components/MyBooks/MyBooks";
import { api } from "./Api";

export async function loadGenres() {
  const genres = await api.get<Genre[]>("/genres");
  return genres;
}
