import './Category.css';
import { useNavigate } from 'react-router-dom';

export default function Category({ img, category }) {
  const navigate = useNavigate();

  const handleClick = () => {
    const normalized = category.toLowerCase();
    navigate(`/search?category=${encodeURIComponent(normalized)}`);
  };

  return (
    <div className="category" onClick={handleClick}>
      <img src={img} alt={category} draggable="false" />
      <span>{category}</span>
    </div>
  );
}
