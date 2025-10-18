import { useEffect, useState, useMemo } from 'react';
import MasterMapPage from '../MasterMapPage/MasterMapPage';
import { fetchMasters } from '../../service/FetchMaster';
import { fetchMasterAddresses } from '../../service/FetchMasterAddresses';

export default function MasterList({ search, sort, city, selectedDate, selectedServiceType, onFiltered }) {
  const [masters, setMasters] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [selectedWeekDay, setSelectedWeekDay] = useState('');

  // Загружаем оба DTO и связываем по id
  useEffect(() => {
    Promise.all([fetchMasters(), fetchMasterAddresses()])
      .then(([masterData, addressData]) => {
        const addressMap = new Map(addressData.map(addr => [addr.id, addr]));
        const merged = masterData.map(master => ({
          ...master,
          address: addressMap.get(master.id)
        }));
        setMasters(merged);
        setAddresses(addressData);
      })
      .catch(err => console.error('Ошибка при загрузке мастеров:', err));
  }, []);

  useEffect(() => {
    if (!selectedDate) {
      setSelectedWeekDay('');
      return;
    }

    const date = new Date(selectedDate);
    const dayIndex = date.getDay();
    const weekDays = ['Sun', 'Mon', 'Tues', 'Wed', 'Thurs', 'Fri', 'Sat'];
    setSelectedWeekDay(weekDays[dayIndex]);
  }, [selectedDate]);

  const normalizedSearch = search.trim().toLowerCase();
  const normalizedCity = city.trim().toLowerCase();
  const normalizedServiceType = selectedServiceType.trim().toLowerCase();

  const filtered = useMemo(() => {
    return masters.filter(master => {
      const matchesSearch =
        !normalizedSearch ||
        master.name?.toLowerCase().includes(normalizedSearch) ||
        master.secondName?.toLowerCase().includes(normalizedSearch) ||
        master.serviceTypes?.some(type => type.toLowerCase().includes(normalizedSearch)) ||
        master.serviceDescriptions?.some(desc => desc.toLowerCase().includes(normalizedSearch));

      const matchesCity =
        !normalizedCity || master.city?.toLowerCase() === normalizedCity;

      const matchesSchedule =
        !selectedWeekDay ||
        master.workingDays?.some(day => day.toLowerCase() === selectedWeekDay.toLowerCase());

      const matchesServiceType =
        !normalizedServiceType ||
        master.serviceTypes?.some(type => type.toLowerCase() === normalizedServiceType);

      return matchesSearch && matchesCity && matchesSchedule && matchesServiceType;
    });
  }, [masters, normalizedSearch, normalizedCity, selectedWeekDay, normalizedServiceType]);

  const sorted = useMemo(() => {
    const result = [...filtered];
    switch (sort) {
      case 'rating':
        result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case 'priceAsc':
        result.sort((a, b) => (a.avgPrice || 0) - (b.avgPrice || 0));
        break;
      case 'priceDesc':
        result.sort((a, b) => (b.avgPrice || 0) - (a.avgPrice || 0));
        break;
      default:
        break;
    }
    return result;
  }, [filtered, sort]);

  // Передаём адреса на карту
  useEffect(() => {
    if (typeof onFiltered === 'function') {
      const mapped = sorted
        .filter(master => master.address)
        .map(master => ({
          id: master.id,
          city: master.address.city,
          street: master.address.street,
          houseNumber: master.address.houseNumber,
          name: master.name,
          secondName: master.secondName
        }));
      onFiltered(mapped);
    }
  }, [sorted, onFiltered]);

  return (
    <div>
      <ul id="master-list">
        {sorted.map(master => (
          <li className="card" key={master.id}>
            <MasterMapPage {...master} />
          </li>
        ))}
      </ul>
    </div>
  );
}
