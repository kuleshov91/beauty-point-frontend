import './ServiceEditorModal.css';

export default function ServiceEditorModal({
  services,
  serviceTypes,
  onChange,
  onAdd,
  onDelete,
  onSave,
  onCancel
}) {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>Edit Services</h3>

        <div className="services-edit-list">
          {Array.isArray(services) && services.map((service, index) => (
            <div key={index} className="service-block">
              <div className="service-main-row">
                <select
                  className="compact-select"
                  value={service.serviceType || ''}
                  onChange={e => onChange(index, 'serviceType', e.target.value)}
                >
                  <option value="">Type</option>
                  {serviceTypes.map((type, i) => (
                    <option key={i} value={type}>{type}</option>
                  ))}
                </select>

                <input
                  className="compact-input"
                  type="number"
                  value={service.duration ?? ''}
                  onChange={e => onChange(index, 'duration', e.target.valueAsNumber)}
                  placeholder="Duration"
                />

                <input
                  className="compact-input"
                  type="number"
                  value={service.price ?? ''}
                  onChange={e => onChange(index, 'price', e.target.valueAsNumber)}
                  placeholder="Price"
                />

                <div className="delete-button-wrapper">
                  <button className="delete-button" onClick={() => onDelete(index)}>✕</button>
                </div>
              </div>

              <input
                className="description-input"
                type="text"
                value={service.description || ''}
                onChange={e => onChange(index, 'description', e.target.value)}
                placeholder="Description"
              />
            </div>
          ))}
        </div>

        <button className="add-button" onClick={onAdd}>Add service</button>

        <div className="button-group">
          <button className="save-button" onClick={onSave}>Save</button>
          <button className="cancel-button" onClick={onCancel}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
