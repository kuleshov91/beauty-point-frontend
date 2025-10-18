import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import './Search.css';
import SimpleHeader from '../components/SimpleHeader/SimpleHeader.jsx';
import YandexMap from '../components/YandexMap/YandexMap.jsx';
import Filter from '../components/Filter/Filter.jsx';

export default function Search() {
  const [selectedCity, setSelectedCity] = useState('');
  const [filteredAddresses, setFilteredAddresses] = useState([]);

  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const initialCategory = params.get('category') || '';

  return (
    <>
      <SimpleHeader />
      <div id="search-container">
        <Filter
          selectedCity={selectedCity}
          setSelectedCity={setSelectedCity}
          onFilteredAddresses={setFilteredAddresses}
          initialCategory={initialCategory}
        />
        <YandexMap
          selectedCity={selectedCity}
          addresses={filteredAddresses}
        />
      </div>
    </>
  );
}
