import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiKey, cityMap, streetMap } from '../../data';
import './YandexMap.css';

export default function YandexMap({ selectedCity, addresses = [] }) {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const ymapsRef = useRef(null);
  const coordCache = useRef({});
  const mapReady = useRef(false);
  const navigate = useNavigate();

  // Загрузка API Яндекс.Карт
  useEffect(() => {
    if (window.ymaps && window.ymaps.Map) {
      ymapsRef.current = window.ymaps;
      window.ymaps.ready(initMap);
      return;
    }

    const script = document.createElement('script');
    script.src = `https://api-maps.yandex.ru/2.1/?apikey=${apiKey}&lang=ru_RU`;
    script.type = 'text/javascript';
    script.onload = () => {
      window.ymaps.ready(() => {
        ymapsRef.current = window.ymaps;
        initMap();
      });
    };
    document.head.appendChild(script);
  }, []);

  // Инициализация карты
  const initMap = () => {
    if (!mapRef.current || mapInstance.current || !ymapsRef.current) return;

    mapInstance.current = new ymapsRef.current.Map(mapRef.current, {
      center: [53.9, 27.56],
      zoom: 11,
      controls: ['zoomControl', 'typeSelector']
    });

    mapReady.current = true;
  };

  // Центрирование карты по выбранному городу
  useEffect(() => {
    if (!mapReady.current || !selectedCity || !ymapsRef.current || !mapInstance.current) return;

    const cityRu = cityMap[selectedCity] || selectedCity;
    const cachedCoords = coordCache.current[cityRu];

    const centerMap = coords => {
      mapInstance.current.setCenter(coords, 11);
    };

    if (cachedCoords) {
      centerMap(cachedCoords);
      return;
    }

    ymapsRef.current.geocode(cityRu).then(res => {
      const coords = res.geoObjects.get(0)?.geometry?.getCoordinates();
      if (coords) {
        coordCache.current[cityRu] = coords;
        centerMap(coords);
      }
    });
  }, [selectedCity]);

  // Добавление маркеров мастеров
  useEffect(() => {
    if (!mapReady.current || !ymapsRef.current || !mapInstance.current || addresses.length === 0) return;

    mapInstance.current.geoObjects.removeAll();

    addresses.forEach((addr, index) => {
      const cityRu = cityMap[addr.city] || addr.city;
      const streetRu = streetMap[addr.street] || addr.street;
      const fullAddress = `${cityRu}, ${streetRu} ${addr.houseNumber}`;
      const fullName = `${addr.name || ''} ${addr.secondName || ''}`.trim();

      const cachedCoords = coordCache.current[fullAddress];

      const createPlacemark = coords => {
        const placemark = new ymapsRef.current.Placemark(coords, {
          hintContent: fullName || `Мастер ${addr.id}`,
          balloonContent: fullName || `Мастер ${addr.id}`
        });

        placemark.events.add('click', () => {
          console.log('[Map] Переход к мастеру:', addr.id);
          navigate('/profile', { state: { masterId: addr.id } });
        });

        mapInstance.current.geoObjects.add(placemark);
      };

      if (cachedCoords) {
        createPlacemark(cachedCoords);
        return;
      }

      setTimeout(() => {
        ymapsRef.current.geocode(fullAddress).then(res => {
          const coords = res.geoObjects.get(0)?.geometry?.getCoordinates();
          if (coords) {
            coordCache.current[fullAddress] = coords;
            createPlacemark(coords);
          }
        });
      }, index * 200);
    });
  }, [addresses]);

  return <div id="map" ref={mapRef} />;
}
