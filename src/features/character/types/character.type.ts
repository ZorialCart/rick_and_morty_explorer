export interface Character {
    id: number;
    name: string;
    status: "Alive" | "Dead" | "unknown";
    species: string;
    gender: "Male" | "Female" | "Genderless" | "unknown";
    origin: MoreDetails;
    location: MoreDetails;
    image: string;
    created: string;

}

export interface MoreDetails{
  name: string;
  url: string;
}