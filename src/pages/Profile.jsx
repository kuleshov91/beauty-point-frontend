import { useEffect, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import SimpleHeader from '../components/SimpleHeader/SimpleHeader';
import ProfileDescription from '../components/ProfileDescription/ProfileDescription';
import Schedule from '../components/Schedule/Schedule';
import Services from '../components/Services/Services';
import BookingModal from '../components/BookingModal/BookingModal';
import './Profile.css';
import locationImg from '/img/icons/location.png';
import { fetchMasterProfile } from '../service/FetchMasterProfile';

export default function Profile() {
  const [masterProfile, setMasterProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);

  const location = useLocation();
  const [searchParams] = useSearchParams();

  const masterId = location.state?.masterId || searchParams.get('id');

  const clientId = (() => {
    const token = localStorage.getItem('token');
    if (!token) return null;
    try {
      return JSON.parse(atob(token.split('.')[1])).id;
    } catch {
      return null;
    }
  })();

  useEffect(() => {
    if (masterId) {
      fetchMasterProfile(masterId).then(responseJson => {
        setMasterProfile(responseJson);
        setLoading(true);
      });
    }
  }, [masterId]);

  useEffect(() => {
    document.body.style.overflow = showBookingModal ? 'hidden' : 'auto';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [showBookingModal]);

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <span key={i} className={i < rating ? 'star selected' : 'star'}>★</span>
    ));
  };

  const filteredReviews = masterProfile?.bookingDtoList?.filter(
    r => typeof r.review === 'string' && r.review.trim().length > 0
  );

  if (!masterId) {
    return (
      <>
        <SimpleHeader />
        <div id="profile-container">
          <h2>Мастер не найден</h2>
          <p>Пожалуйста, перейдите на страницу мастера через карту или список.</p>
        </div>
      </>
    );
  }

  return (
    <>
      <SimpleHeader />
      {loading && (
        <ProfileDescription
          {...masterProfile}
          onBookClick={() => setShowBookingModal(true)}
        />
      )}
      <div id="profile-container">
        <div id="profile-info">
          <div id="about-services">
            <div>
              <h2>About us</h2>
              <div id="text">{masterProfile?.aboutUs}</div>
            </div>
            <hr />
            <h2>Services</h2>
            <Services services={masterProfile?.serviceDtoList} />
          </div>
          <div id="location-schedule">
            <div>
              <h2>Location</h2>
              <div id="location">
                <div><img src={locationImg} draggable="false" /></div>
                <span>{masterProfile?.address.city}, {masterProfile?.address.street} {masterProfile?.address.houseNumber}</span>
              </div>
            </div>
            <hr />
            <h2><i className="fa-solid fa-calendar-days"></i> Working hours</h2>
            <Schedule schedule={masterProfile?.scheduleDtoList} />
          </div>
        </div>
        <hr />
        <h2>Reviews</h2>
        <div id="reviews-container">
          {filteredReviews?.length > 0 ? (
            <div className="reviews-scroll">
              {filteredReviews.map((review, index) => (
                <div key={index} className="review-card">
                  {review.rating > 0 && (
                    <div className="review-rating">{renderStars(review.rating)}</div>
                  )}
                  <div className="review-text">{review.review}</div>
                </div>
              ))}
            </div>
          ) : (
            <p>No reviews yet.</p>
          )}
        </div>
      </div>

      {showBookingModal && (
        <BookingModal
          services={masterProfile.serviceDtoList}
          schedule={masterProfile.scheduleDtoList}
          masterId={masterProfile.id}
          clientId={clientId}
          onClose={() => setShowBookingModal(false)}
        />
      )}
    </>
  );
}
