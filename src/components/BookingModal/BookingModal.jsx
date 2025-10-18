import './BookingModal.css';
import { useState } from 'react';

export default function BookingModal({ services, schedule, masterId, clientId, onClose }) {
  const [selectedServiceId, setSelectedServiceId] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  const dayMap = {
    0: 'Sun',
    1: 'Mon',
    2: 'Tues',
    3: 'Wed',
    4: 'Thurs',
    5: 'Fri',
    6: 'Sat'
  };

  const allowedWeekDays = schedule.map(s => s.weekDay);
  const selectedWeekDayName = selectedDate ? dayMap[new Date(selectedDate).getDay()] : null;
  const currentSlot = selectedWeekDayName
    ? schedule.find(s => s.weekDay === selectedWeekDayName)
    : null;

  const timeSlots = [];
  if (currentSlot) {
    const startHour = parseInt(currentSlot.startTime.split(':')[0]);
    const endHour = parseInt(currentSlot.endTime.split(':')[0]);
    for (let h = startHour; h < endHour; h++) {
      timeSlots.push(`${h.toString().padStart(2, '0')}:00`);
    }
  }

  const isDateAllowed = (dateStr) => {
    const dayName = dayMap[new Date(dateStr).getDay()];
    return allowedWeekDays.includes(dayName);
  };

  const handleSubmit = () => {
    const bookingDate = `${selectedDate}T${selectedTime}:00`;
    console.log(bookingDate);
    console.log('Booking payload:', {
        masterId,
        clientId,
        serviceId: selectedServiceId,
        bookingDate
      });
    fetch('http://localhost:8080/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        masterId,
        clientId,
        serviceId: selectedServiceId,
        bookingDate
      })
    })
      .then(() => onClose())
      .catch(err => console.error('Booking error:', err));
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>Sign up for a service</h3>

        <div className="form-group">
          <label>Choose service:</label>
          <select
            value={selectedServiceId}
            onChange={e => setSelectedServiceId(e.target.value)}
            className="full-width"
          >
            <option value="">Select service</option>
            {services.map(s => (
              <option key={s.id} value={s.id}>
                {s.description} — {s.price} BYN
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Choose date:</label>
          <input
            type="date"
            value={selectedDate}
            onChange={e => setSelectedDate(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            className="full-width"
          />
        </div>

        {selectedDate && !isDateAllowed(selectedDate) && (
          <p className="warning">This day is not available in master's schedule.</p>
        )}

        {selectedDate && isDateAllowed(selectedDate) && (
          <div className="form-group">
            <label>Choose time:</label>
            <select
              value={selectedTime}
              onChange={e => setSelectedTime(e.target.value)}
              className="full-width"
            >
              <option value="">Select time</option>
              {timeSlots.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
        )}

        <div className="button-group">
          <button
            className="confirm-button"
            onClick={handleSubmit}
            disabled={!selectedServiceId || !selectedDate || !selectedTime}
          >
            Confirm appointment
          </button>
          <button className="cancel-button" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
