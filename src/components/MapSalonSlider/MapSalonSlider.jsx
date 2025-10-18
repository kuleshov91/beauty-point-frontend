import './MapSalonSlider.css';
import { useState, useEffect } from 'react';
import { fetchSalonImages } from '../../service/FetchSalonImages';

export default function MapSalonSlider({ id, setActive, setUnactive }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [salonImages, setSalonImages] = useState([]);
  const [loading, setLoading] = useState(false);

  const salonDir = `/storage/${id}/salon/`;

  useEffect(() => {
    async function fetchData(id) {
      try {
        const responseJson = await fetchSalonImages(id);
        if (Array.isArray(responseJson) && responseJson.length > 0) {
          setSalonImages(responseJson);
        } else {
          setSalonImages([]);
        }
        setLoading(true);
      } catch (err) {
        console.error('[MapSalonSlider] Ошибка загрузки изображений:', err);
        setSalonImages([]);
        setLoading(true);
      }
    }

    fetchData(id);
  }, [id]);

  const goPrev = () => {
    if (salonImages.length === 0) return;
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? salonImages.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const goNext = () => {
    if (salonImages.length === 0) return;
    const isLastSlide = currentIndex === salonImages.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  const currentImage = salonImages[currentIndex]?.salonImage;

  return (
    <div id="map-salon-slider">
      {salonImages.length > 0 && (
        <div
          className="circle circle-left"
          onClick={goPrev}
          onMouseEnter={setUnactive}
          onMouseLeave={setActive}
        >
          <i id="left" className="fa-solid fa-angle-left"></i>
        </div>
      )}
      <div id="salon-photo">
        {loading && currentImage && (
            <img src={salonDir + currentImage} draggable="false" />
            )}
      </div>
      {salonImages.length > 0 && (
        <div
          className="circle circle-right"
          onClick={goNext}
          onMouseEnter={setUnactive}
          onMouseLeave={setActive}
        >
          <i id="right" className="fa-solid fa-angle-right"></i>
        </div>
      )}
    </div>
  );
}
