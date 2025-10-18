import { useEffect, useState } from 'react';
import './MasterProfileDescription.css';
import locationImg from '/img/icons/location.png';
import star from '/img/icons/star.png';
import SalonSlider from '../SalonSlider/SalonSlider.jsx';
import { useNavigate } from 'react-router-dom';

export default function MasterProfileDescription({ id, name, secondName, serviceTypes, rating, address }) {
  const navigate = useNavigate();
  const mainImg = '/storage/' + id + '/main.jpg';
  const [imageExists, setImageExists] = useState(true);

  const handleAppointmentsClick = () => {
    navigate('/master-appointments', { state: { masterId: id } });
  };

  // Проверка существования изображения
  useEffect(() => {
    const img = new Image();
    img.src = mainImg;
    img.onload = () => setImageExists(true);
    img.onerror = () => setImageExists(false);
  }, [mainImg]);

  return (
    <div id="profile-desc-container">
      <div>
        <SalonSlider id={id} />
        <div id="profile-desc">
          <span id="name">{name + (secondName ? ' ' + secondName : '')}</span>
          <span>
            {Array.isArray(serviceTypes) && serviceTypes.map((service, index) => (
              service + (index < serviceTypes.length - 1 ? ', ' : '')
            ))}
          </span>
          <div id="location">
            <img src={locationImg} draggable="false" />
            <span>{address?.city || ''}, {address?.street || ''} {address?.houseNumber || ''}</span>
          </div>
          <button id="book-service" onClick={handleAppointmentsClick}>My appointments</button>
        </div>
      </div>
      <div>
        <div id="profile-main-image">
          {imageExists && <img src={mainImg} draggable="false" />}
        </div>
        <div id="rating">
          <img src={star} draggable="false" />
          <span>{rating === 0 ? '0' : rating}</span>
        </div>
      </div>
    </div>
  );
}
