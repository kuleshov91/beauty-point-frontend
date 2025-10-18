import './Filter.css';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchCities } from '../../service/FetchCities';
import { fetchMasters } from '../../service/FetchMaster';
import MasterList from '../MasterList/MasterList';

export default function Filter({ selectedCity, setSelectedCity, onFilteredAddresses, initialCategory }) {
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('Sort by');
  const [cities, setCities] = useState([]);
  const [selectedDate, setSelectedDate] = useState('');
  const [serviceTypes, setServiceTypes] = useState([]);
  const [selectedServiceType, setSelectedServiceType] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    fetchCities().then(data => {
      setCities(data);
      if (data.length > 0 && !selectedCity) {
        setSelectedCity(data[2]);
      }
    });

    fetchMasters().then(data => {
      const allTypes = new Set();
      data.forEach(master => {
        master.serviceTypes?.forEach(type => allTypes.add(type));
      });

      const typesArray = Array.from(allTypes);
      setServiceTypes(typesArray);

      // Сопоставляем initialCategory с оригинальной строкой из бэка
      if (initialCategory) {
        const matched = typesArray.find(type => type.toLowerCase() === initialCategory.toLowerCase());
        if (matched) {
          setSelectedServiceType(matched);
        }
      }
    });
  }, []);

  const handleBack = () => {
    navigate('/', { replace: true });
  };

  return (
    <div id="filter-container">
      <div className="filter-panel">
        <div id="back-button" onClick={handleBack}>
          <i id="back" className="fa-solid fa-angle-left"></i>
          <span>Main page</span>
        </div>

        <h2>All services</h2>

        <form onSubmit={e => e.preventDefault()}>
          <div id="search-field">
            <i id="search-icon" className="fa-solid fa-magnifying-glass"></i>
            <input
              type="text"
              placeholder="Search by service or master"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            {search && (
              <i
                id="clear"
                className="fa-solid fa-xmark"
                onClick={() => setSearch('')}
              ></i>
            )}
          </div>

          <div id="filter">
            <select id="sort-by" value={sort} onChange={e => setSort(e.target.value)}>
              <option disabled hidden>Sort by</option>
              <option value="rating">Rating</option>
              <option value="priceAsc">Price (ascending)</option>
              <option value="priceDesc">Price (descending)</option>
            </select>

            <input
              id="date"
              type="date"
              value={selectedDate}
              onChange={e => setSelectedDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              className="full-width"
            />

            <select
              id="service-type-select"
              value={selectedServiceType}
              onChange={e => setSelectedServiceType(e.target.value)}
            >
              <option value="">All services</option>
              {serviceTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>

            <select
              id="city-select"
              value={selectedCity}
              onChange={e => setSelectedCity(e.target.value)}
            >
              {cities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>
        </form>
      </div>

      <MasterList
        search={search}
        sort={sort}
        city={selectedCity}
        selectedDate={selectedDate}
        selectedServiceType={selectedServiceType}
        onFiltered={onFilteredAddresses}
      />
    </div>
  );
}
