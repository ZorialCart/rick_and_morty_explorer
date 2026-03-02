import { Alert, Modal } from "antd";
import type { Character } from "../types/character.type";
import { useFetch } from "../hooks/useFetch";
import { characterService } from "../services/character.service";
import '../styles/ModalStyle.css';
import { Atom } from "react-loading-indicators";

interface ModalProps {
    characterId: number;
    onClose: () => void;
}

export const CharacterModalDetails = ({ characterId, onClose }: ModalProps) => {
    const { data, loading, error } = useFetch<Character>(
        characterService.getById(characterId)
    );

    return (
        <div className="modal-overlay">
            <Modal
                open={true}
                onCancel={onClose}
                footer={null}
                centered
            >
                {loading && (
                    <div style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        minHeight: 200,
                    }}>
                        <Atom
                            color="#00ff9f"
                            text="Abriendo portal..."
                            textColor="#ffffff"
                        />
                    </div>
                )}

                {error && (
                    <Alert
                        title="Error"
                        description="No se pudo cargar la información"
                        type="error"
                        closable
                    />
                )}

                {data && !loading && !error && (
                    <div className="character-modal-content">
                        <img
                            src={data.image}
                            alt={data.name}
                            className="character-modal-image"
                        />
                        <h2 className="character-modal-title">{data.name}</h2>

                        <p className="character-modal-info">
                            <strong>Status:</strong> {data.status}
                        </p>
                        <p className="character-modal-info">
                            <strong>Species:</strong> {data.species}
                        </p>
                        <p className="character-modal-info">
                            <strong>Origin:</strong> {data.origin.name}
                        </p>
                        <p className="character-modal-info">
                            <strong>Location:</strong> {data.location.name}
                        </p>
                    </div>
                )}
            </Modal>
        </div>
    );
};