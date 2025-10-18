import './ScheduleEditorModal.css';

const weekDays = [
    { value: 'Mon', label: 'Mon' },
    { value: 'Tues', label: 'Tues' },
    { value: 'Wed', label: 'Wed' },
    { value: 'Thurs', label: 'Thurs' },
    { value: 'Fri', label: 'Fri' },
    { value: 'Sat', label: 'Sat' },
    { value: 'Sun', label: 'Sun' }
  ];

export default function ScheduleEditorModal({
  schedule,
  onChange,
  onAdd,
  onDelete,
  onSave,
  onCancel
}) {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>Edit Working Hours</h3>

        <div className="schedule-edit-list">
          {Array.isArray(schedule) && schedule.map((entry, index) => (
            <div key={index} className="schedule-row">
              <select
                value={entry.weekDay || ''}
                onChange={e => onChange(index, 'weekDay', e.target.value)}
              >
                <option value="">Day</option>
                {weekDays.map(day => (
                  <option key={day.value} value={day.value}>{day.label}</option>
                ))}
              </select>

              <input
                type="time"
                value={entry.startTime || ''}
                onChange={e => onChange(index, 'startTime', e.target.value)}
              />

              <span>–</span>

              <input
                type="time"
                value={entry.endTime || ''}
                onChange={e => onChange(index, 'endTime', e.target.value)}
              />

              <button className="delete-button" onClick={() => onDelete(index)}>✕</button>
            </div>
          ))}
        </div>

        <button className="add-button" onClick={onAdd}>Add time slot</button>

        <div className="button-group">
          <button className="save-button" onClick={onSave}>Save</button>
          <button className="cancel-button" onClick={onCancel}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
