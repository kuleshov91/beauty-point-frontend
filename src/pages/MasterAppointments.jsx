import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import SimpleHeader from '../components/SimpleHeader/SimpleHeader';
import './MasterAppointments.css';
import { fetchMasterAppointments } from '../service/MasterAppointmentsService';
import MasterStats from '../components/MasterStats/MasterStats';

export default function MasterAppointments() {
  const [appointments, setAppointments] = useState({
    currentAppointments: [],
    pastAppointments: []
  });
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const masterId = location.state?.masterId;

  useEffect(() => {
    if (masterId) {
      fetchMasterAppointments(masterId)
        .then(data => {
          setAppointments({
            currentAppointments: data.currentAppointments || [],
            pastAppointments: data.pastAppointments || []
          });
          setLoading(true);
        })
        .catch(error => {
          console.error('Error fetching master appointments:', error);
          setLoading(true);
        });
    }
  }, [masterId]);

  const formatDate = (dateString) =>
    new Date(dateString).toLocaleString('en-US', {
      weekday: 'short',
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <span key={i}>{i < rating ? '★' : '☆'}</span>
    ));
  };

  return (
    <>
      <SimpleHeader />
      <div id="master-appointments-container">
        <div className="appointments-column">
          <h2 className="service-h">Current appointments</h2>
          {loading ? (
            appointments.currentAppointments.length > 0 ? (
              <ul>
                {appointments.currentAppointments.map(app => (
                  <li className="service-li" key={app.id}>
                    {app.serviceName} — {formatDate(app.bookingDate)}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="service-h">No current appointments.</p>
            )
          ) : (
            <p>Loading...</p>
          )}

          <hr />
          <h2 className="service-h">Past appointments</h2>
          {loading ? (
            appointments.pastAppointments.length > 0 ? (
              <ul>
                {appointments.pastAppointments.map(app => (
                  <li  className="service-li" key={app.id}>
                    {app.serviceName} — {formatDate(app.bookingDate)}
                    <div>Rating: {renderStars(app.rating)}</div>
                    <div>Review: {app.review || 'No review'}</div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="service-h">No past appointments.</p>
            )
          ) : (
            <p>Loading...</p>
          )}
        </div>

        <div className="stats-column">
          <MasterStats masterId={masterId} />
        </div>
      </div>
    </>
  );
}
