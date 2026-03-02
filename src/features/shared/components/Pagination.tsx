import { Button } from "antd";
import "../styles/Pagination.css";

interface Props {
  page: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (newPage: number) => void;
}


export const Pagination = ({ page, totalItems, pageSize, onPageChange }: Props) => {
  const totalPages = Math.ceil(totalItems / pageSize);

  return (
    <div className="pagination-container">
      <Button color="default" variant="solid"
        className="pagination-button"
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
      >
        Anterior
      </Button>

      <span className="pagination-page">
        {page} / {totalPages || 1}
      </span>

      <Button color="default" variant="solid"
        className="pagination-button"
        disabled={page === totalPages || totalPages === 0}
        onClick={() => onPageChange(page + 1)}
      >
        Siguiente
      </Button>
    </div>
  );
};