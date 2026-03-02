import { Button, Card } from "antd";
import type { Character } from "../types/character.type";
import '../styles/GridStyle.css';

interface CharacterGridProps {
  characters: Character[];
  onDetails?: (id: number) => void;
}

export const CharacterGrid = ({ characters, onDetails }: CharacterGridProps) => {
  if (!characters || characters.length === 0) {
    return <div className="empty-state">Personajes no encontrados</div>;
  }

  return (
    <div className="character-grid">
      {characters.map((char) => {
        const statusClass =
          char.status === 'Alive'
            ? 'status-alive'
            : char.status === 'Dead'
              ? 'status-dead'
              : 'status-unknown';

        return (
          <Card
            key={char.id}
            hoverable
            className="character-card"
          >
            <Card.Meta
              avatar={<img src={char.image} alt={char.name} />}
              title={<span>{char.name}</span>}
              description={
                <div>
                  <p>Gender: {char.gender}</p>
                  <p className={statusClass}> {char.status}</p>
                  <Button color="cyan" variant="solid"
                    onClick={() => onDetails?.(char.id)}
                  >
                    View details
                  </Button>
                </div>
              }
            />
          </Card>
        );
      })}
    </div>
  );
};