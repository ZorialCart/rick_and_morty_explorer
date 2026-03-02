import { useState } from "react";
import { useFetch } from "../hooks/useFetch";
import { characterService } from "../services/character.service";
import { useDebounce } from "../../shared/hooks/useDebounce";
import { Atom } from "react-loading-indicators";

interface Character {
    id: number;
    name: string;
    status: string;
    image: string;
}

export const CharacterSearch = () => {
    const [search, setSearch] = useState("");
    const debouncedSearch = useDebounce(search, 500);

    const { data, loading, error } = useFetch<{ results: Character[] }>(
        characterService.getAll({ name: debouncedSearch })
    );

    return (
        <div>
            <input
                type="text"
                placeholder="Buscar personaje..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ marginBottom: "16px", padding: "8px", width: "300px" }}
            />

            {loading && (
                <div style={{
                    display: "flex",
                    justifyContent: "center",
                    margin: "20px 0",
                }}>
                    <Atom
                        color="#00ff9f"
                        text="Cargando..."
                        textColor="#ffffff"
                    />
                </div>
            )}
            {error && <p>Error: {error.message}</p>}

            <div className="grid">
                {data?.results.map((char) => (
                    <div key={char.id} className="card">
                        <img src={char.image} alt={char.name} />
                        <h3>{char.name}</h3>
                        <p>{char.status}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};