import './ProfileDescription.css';
import locationImg from '/img/icons/location.png';
import star from '/img/icons/star.png';
import SalonSlider from '../SalonSlider/SalonSlider.jsx';

export default function ProfileDescription({ id, name, secondName, serviceTypes, rating, address, onBookClick }) {
  const mainImg = '/storage/' + id + '/main.jpg';

  return (
    <div id="profile-desc-container">
      <div>
        <SalonSlider id={id} />
        <div id="profile-desc">
          <span id="name">{name + (secondName ? ' ' + secondName : '')}</span>
          <span>
            {serviceTypes.map((service, index) => (
              service + (index < serviceTypes.length - 1 ? ', ' : '')
            ))}
          </span>
          <div id="location">
            <img src={locationImg} draggable="false" />
            <span>{address.city}, {address.street} {address.houseNumber}</span>
          </div>
          <button id="book-service" onClick={onBookClick}>Sign up now</button>
        </div>
      </div>
      <div>
        <div id="profile-main-image">
          <img src={mainImg} draggable="false" />
        </div>
        <div id="rating">
          <img src={star} draggable="false" />
          <span>{rating === 0 ? '0' : rating}</span>
        </div>
      </div>
    </div>
  );
}
