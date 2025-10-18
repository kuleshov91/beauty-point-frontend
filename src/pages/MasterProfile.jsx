import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import SimpleHeader from '../components/SimpleHeader/SimpleHeader';
import MasterProfileDescription from '../components/MasterProfileDescription/MasterProfileDescription';
import Services from '../components/Services/Services';
import Schedule from '../components/Schedule/Schedule';
import ServiceEditorModal from '../components/ServiceEditorModal/ServiceEditorModal';
import ScheduleEditorModal from '../components/ScheduleEditorModal/ScheduleEditorModal';
import locationImg from '/img/icons/location.png';
import './MasterProfile.css';
import {
  fetchMasterProfile,
  updateMasterProfile,
  updateMasterServices
} from '../service/MasterProfileService';

export default function MasterProfile() {
  const [masterProfile, setMasterProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [editSection, setEditSection] = useState(null);
  const [serviceTypes, setServiceTypes] = useState([]);
  const location = useLocation();

  useEffect(() => {
    const id = location.state?.masterId;
    if (!id) return;

    fetchMasterProfile(id).then(profile => {
      const safeProfile = {
        ...profile,
        serviceDtoList: profile.serviceDtoList || [],
        scheduleDtoList: profile.scheduleDtoList || [],
        bookingDtoList: profile.bookingDtoList || [],
        address: profile.address || { city: '', street: '', houseNumber: '' }
      };
      setMasterProfile(safeProfile);
      setLoading(true);
    });

    fetch('http://localhost:8080/masters/service-types')
      .then(res => res.json())
      .then(data => setServiceTypes(Array.isArray(data) ? data : []))
      .catch(err => console.error('Ошибка при загрузке типов услуг:', err));
  }, []);

  useEffect(() => {
    document.body.style.overflow = ['services', 'schedule'].includes(editSection) ? 'hidden' : 'auto';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [editSection]);

  if (!masterProfile) return null;

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <span key={i} className={i < rating ? 'star selected' : 'star'}>★</span>
    ));
  };

  const handleChange = (field, value) => {
    setMasterProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleLocationChange = (key, value) => {
    setMasterProfile(prev => ({
      ...prev,
      address: { ...prev.address, [key]: value }
    }));
  };

  const handleServiceChange = (index, field, value) => {
    const updated = [...masterProfile.serviceDtoList];
    updated[index][field] = value;
    setMasterProfile(prev => ({ ...prev, serviceDtoList: updated }));
  };

  const handleServiceAdd = () => {
    const newService = { type: '', duration: 0, price: 0, description: '' };
    setMasterProfile(prev => ({
      ...prev,
      serviceDtoList: [...prev.serviceDtoList, newService]
    }));
  };

  const handleServiceDelete = (index) => {
    const updated = masterProfile.serviceDtoList.filter((_, i) => i !== index);
    setMasterProfile(prev => ({ ...prev, serviceDtoList: updated }));
  };

  const handleScheduleChange = (index, field, value) => {
    const updated = [...masterProfile.scheduleDtoList];
    updated[index][field] = value;
    setMasterProfile(prev => ({ ...prev, scheduleDtoList: updated }));
  };

  const handleScheduleAdd = () => {
    setMasterProfile(prev => ({
      ...prev,
      scheduleDtoList: [...prev.scheduleDtoList, { timeSlot: '' }]
    }));
  };

  const handleScheduleDelete = (index) => {
    const updated = masterProfile.scheduleDtoList.filter((_, i) => i !== index);
    setMasterProfile(prev => ({ ...prev, scheduleDtoList: updated }));
  };

  const handleSave = async () => {
    try {
      await updateMasterProfile(masterProfile.id, masterProfile);
      await updateMasterServices(masterProfile.id, masterProfile.serviceDtoList);
      setEditSection(null);
    } catch (err) {
      console.error('Ошибка при сохранении данных:', err);
    }
  };

  const handleCancel = () => {
    setEditSection(null);
  };

  const filteredReviews = masterProfile?.bookingDtoList?.filter(
    r => typeof r.review === 'string' && r.review.trim().length > 0
  );

  return (
    <>
      <SimpleHeader />
      {loading && <MasterProfileDescription {...masterProfile} />}

      <div id="profile-container">
        <div id="profile-info">
          {/* ABOUT US */}
          <div id="about-services">
            <div className="section-header">
              <h2>About us</h2>
              <span className="edit-link" onClick={() => setEditSection('about')}>Edit</span>
            </div>
            {editSection === 'about' ? (
              <>
                <textarea
                  className="edit-textarea"
                  value={masterProfile.aboutUs}
                  onChange={e => handleChange('aboutUs', e.target.value)}
                />
                <div className="button-group">
                  <button className="save-button" onClick={handleSave}>Save</button>
                  <button className="cancel-button" onClick={handleCancel}>Cancel</button>
                </div>
              </>
            ) : (
              <div id="text">{masterProfile?.aboutUs}</div>
            )}

            <hr />

            {/* SERVICES */}
            <div className="section-header">
              <h2>Services</h2>
              <span className="edit-link" onClick={() => setEditSection('services')}>Edit</span>
            </div>
            <Services services={masterProfile?.serviceDtoList} />
          </div>

          {/* LOCATION */}
          <div id="location-schedule">
            <div className="section-header">
              <h2>Location</h2>
              <span className="edit-link" onClick={() => setEditSection('location')}>Edit</span>
            </div>
            {editSection === 'location' ? (
              <>
                <input
                  type="text"
                  value={masterProfile.address.city}
                  onChange={e => handleLocationChange('city', e.target.value)}
                  placeholder="City"
                />
                <input
                  type="text"
                  value={masterProfile.address.street}
                  onChange={e => handleLocationChange('street', e.target.value)}
                  placeholder="Street"
                />
                <input
                  type="text"
                  value={masterProfile.address.houseNumber}
                  onChange={e => handleLocationChange('houseNumber', e.target.value)}
                  placeholder="House Number"
                />
                <div className="button-group">
                  <button className="save-button" onClick={handleSave}>Save</button>
                  <button className="cancel-button" onClick={handleCancel}>Cancel</button>
                </div>
              </>
            ) : (
              <div id="location">
                <div><img src={locationImg} draggable="false" /></div>
                <span>{masterProfile?.address.city}, {masterProfile?.address.street} {masterProfile?.address.houseNumber}</span>
              </div>
            )}

            <hr />

            {/* SCHEDULE */}
            <div className="section-header">
              <h2><i className="fa-solid fa-calendar-days"></i> Working hours</h2>
              <span className="edit-link" onClick={() => setEditSection('schedule')}>Edit</span>
            </div>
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

      {/* MODALS */}
      {editSection === 'services' &&
        Array.isArray(masterProfile?.serviceDtoList) &&
        serviceTypes.length > 0 && (
        <ServiceEditorModal
          services={masterProfile.serviceDtoList}
          serviceTypes={serviceTypes}
          onChange={handleServiceChange}
          onAdd={handleServiceAdd}
          onDelete={handleServiceDelete}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}

      {editSection === 'schedule' &&
        Array.isArray(masterProfile?.scheduleDtoList) && (
        <ScheduleEditorModal
          schedule={masterProfile.scheduleDtoList}
          onChange={handleScheduleChange}
          onAdd={handleScheduleAdd}
          onDelete
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}
    </>
  );
}
