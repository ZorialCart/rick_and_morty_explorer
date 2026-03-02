import { useEffect, useState } from "react";
import { useFetch } from "../hooks/useFetch";
import { characterService } from "../services/character.service";
import type { Character } from "../types/character.type";
import type { CharacterResponse } from "../types/characterResponse.type";
import { CharacterGrid } from "../components/CharacterGrid";
import { useDebounce } from "../../shared/hooks/useDebounce.ts";
import '../styles/characterpage.css';
import { SearchInput } from "../../shared/components/SearchInput.tsx";
import { CharacterModalDetails } from "../components/CharacterModalDetails.tsx";
import { Atom } from "react-loading-indicators";
import { Pagination } from "antd";

export const CharacterPage = () => {
    const [characterList, setCharacterList] = useState<Character[]>([]);
    const [character, setCharacter] = useState<number | null>(null);

    const [search, setSearch] = useState("");
    const debouncedSearch = useDebounce(search, 500);

    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);

    const { data, loading, error } = useFetch<CharacterResponse>(
        characterService.getAll({
            name: debouncedSearch || undefined,
            page
        })
    );

    useEffect(() => {
        if (data) {
            setTotal(data.info.count);
            setCharacterList(data.results);
        }
    }, [data]);

      useEffect(() => {
    setPage(1); 
  }, [debouncedSearch]);


    return (
        <div className="container">
            <img src="src/assets/title.png" className="titleImg" />

            <SearchInput
                value={search}
                onChange={setSearch}
                placeholder="Search character..."
            />

            <div
                className="character-grid container"
                style={{
                    minHeight: "300px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                {loading ? (
                    <Atom
                        color="#00ff9f"
                        text="Cargando..."
                        textColor="#ffffff"
                    />
                ) : error ? (
                    <p style={{ textAlign: "center" }}>Error al cargar personajes</p>
                ) : characterList.length === 0 ? (
                    <p style={{ textAlign: "center" }}>No se encontraron personajes</p>
                ) : (
                    <CharacterGrid
                        characters={characterList}
                        onDetails={setCharacter}
                    />
                )}
            </div>

            <div style={{ display: "flex", justifyContent: "center", marginTop: 20 }}>
                <Pagination
                    current={page}
                    pageSize={20}
                    total={total}
                    onChange={(newPage) => setPage(newPage)}
                    showSizeChanger={false}
                />
            </div>

            {character && (
                <CharacterModalDetails
                    characterId={character}
                    onClose={() => setCharacter(null)}
                />
            )}
        </div>
    );
};