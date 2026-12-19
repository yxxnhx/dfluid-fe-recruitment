import type { CONTINENTS } from "../constants/archive.constants";

export type Continent = (typeof CONTINENTS)[number]["id"];

export type ContinentFilter = Continent | "all";

export interface Place {
  id: string;
  country: string;
  name: string;
  year: number;
  continent: Continent;
  image: string;
  description: string;
}

export interface PlaceFilter {
  continent: ContinentFilter;
  from: number;
  to: number;
}
