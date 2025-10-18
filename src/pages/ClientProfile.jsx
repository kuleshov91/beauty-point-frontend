import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import SimpleHeader from '../components/SimpleHeader/SimpleHeader';
import './ClientProfile.css';
import { fetchClientProfile } from '../service/ClientProfileService';

export default function ClientProfile() {
  const [clientProfile, setClientProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(0);
  const location = useLocation();
  const clientId = location.state?.clientId;

  useEffect(() => {
    if (clientId) {
      fetchClientProfile(clientId).then(data => {
        setClientProfile(data);
        setLoading(true);
      });
    }
  }, [clientId]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      weekday: 'short',
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(<span key={i}>{i < rating ? '★' : '☆'}</span>);
    }
    return stars;
  };

  const openReviewModal = (booking) => {
    setSelectedBooking(booking);
    setReviewText(booking.review || '');
    setReviewRating(booking.rating || 0);
    setShowModal(true);
  };

  const closeReviewModal = () => {
    setSelectedBooking(null);
    setReviewText('');
    setReviewRating(0);
    setShowModal(false);
  };

  const submitReview = () => {
    fetch(`http://localhost:8080/bookings/${selectedBooking.id}/review`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        review: reviewText,
        rating: reviewRating
      })
    })
      .then(() => {
        closeReviewModal();
        fetchClientProfile(clientId).then(data => setClientProfile(data));
      })
      .catch(err => console.error('Review submit error:', err));
  };

  const cancelBooking = (bookingId) => {
    fetch(`http://localhost:8080/bookings/${bookingId}`, {
      method: 'DELETE'
    })
      .then(() => {
        fetchClientProfile(clientId).then(data => setClientProfile(data));
      })
      .catch(err => console.error('Cancel booking error:', err));
  };

  return (
    <>
      <SimpleHeader />
      <div id="client-profile-container">
        <h2 class="service-h">My profile</h2>
        {loading && (
          <>
            <hr />
            <h3 class="service-h">Active appointments</h3>
            <ul>
              {clientProfile.currentAppointments.map(app => (
                <li key={app.id}>
                  {app.serviceName} — {formatDate(app.bookingDate)} — {app.masterName}
                  <button onClick={() => cancelBooking(app.id)}>Cancel</button>
                </li>
              ))}
            </ul>

            <hr />
            <h3 class="service-h">Past appointments</h3>
            <ul>
              {clientProfile.pastAppointments.map(app => (
                <li class="service-li" key={app.id}>
                  {app.serviceName} — {formatDate(app.bookingDate)} — {app.masterName}
                  <div>Rating: {renderStars(app.rating)}</div>
                  <button onClick={() => openReviewModal(app)}>Leave review</button>
                </li>
              ))}
            </ul>
          </>
        )}

        {showModal && selectedBooking && (
          <div className="modal-overlay">
            <div className="modal-content">
              <h3 class="service-h">Leave a review for {selectedBooking.serviceName}</h3>

              <label>Rating:</label>
              <div className="rating-stars">
                {[1, 2, 3, 4, 5].map(num => (
                  <span
                    key={num}
                    className={`star ${num <= reviewRating ? 'selected' : ''}`}
                    onClick={() => setReviewRating(num)}
                  >
                    ★
                  </span>
                ))}
              </div>

              <textarea
                placeholder="Your review..."
                rows={6}
                style={{ width: '100%', resize: 'vertical', fontSize: '14px', padding: '10px' }}
                value={reviewText}
                onChange={e => setReviewText(e.target.value)}
              />

              <br />
              <button onClick={submitReview}>Submit</button>
              <button onClick={closeReviewModal}>Cancel</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
