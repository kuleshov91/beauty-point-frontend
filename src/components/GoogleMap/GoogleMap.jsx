import './GoogleMap.css';
import { APIProvider, Map, Marker } from "@vis.gl/react-google-maps";
import { apiKey } from '../../data';
import { useEffect, useState } from 'react';

export default function GoogleMap() {
  const [locations, setLocations] = useState([]);
  const defaultCenter = { lat: 53.89, lng: 27.57 };

  useEffect(() => {
    async function loadAndGeocode() {
      const res = await fetch('http://localhost:8080/masters/addresses');
      const data = await res.json();

      const geocoded = await Promise.all(
        data.map(async (master) => {
          const address = `${master.city}, ${master.street} ${master.houseNumber}`;
          const geoRes = await fetch(
            `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${apiKey}`
          );
          const geoData = await geoRes.json();
          const location = geoData.results[0]?.geometry?.location;
          return location ? { id: master.id, ...location } : null;
        })
      );

      setLocations(geocoded.filter(Boolean));
    }

    loadAndGeocode();
  }, []);

  return (
    <APIProvider apiKey={apiKey}>
      <div id="map-container">
        <Map defaultCenter={defaultCenter} defaultZoom={11} gestureHandling="greedy">
          {locations.map(loc => (
            <Marker key={loc.id} position={{ lat: loc.lat, lng: loc.lng }} />
          ))}
        </Map>
      </div>
    </APIProvider>
  );
}
