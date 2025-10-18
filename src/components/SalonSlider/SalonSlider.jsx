import './SalonSlider.css';
import { useEffect, useRef, useState } from 'react';
import { fetchSalonImages } from '../../service/FetchSalonImages';

export default function SalonSlider({ id }) {
  const dot = useRef([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slideDone, setSlideDone] = useState(true);
  const [timeID, setTimeID] = useState(null);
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
        console.error('[SalonSlider] Ошибка загрузки изображений:', err);
        setSalonImages([]);
        setLoading(true);
      }
    }

    fetchData(id);
  }, [id]);

  useEffect(() => {
    if (slideDone && salonImages.length > 1) {
      setSlideDone(false);
      const timer = setTimeout(() => {
        goNext();
        setSlideDone(true);
      }, 3000);
      setTimeID(timer);
      return () => clearTimeout(timer);
    }
  }, [slideDone, salonImages]);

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

  const goToSlide = (slideIndex) => {
    if (salonImages.length === 0) return;
    setCurrentIndex(slideIndex);
  };

  const currentImage = salonImages[currentIndex]?.salonImage;

  return (
    <div id="salon-slider">
      {salonImages.length > 0 && (
        <i id="left" className="fa-solid fa-angle-left" onClick={goPrev}></i>
      )}
      <div id="salon-photo">
        {loading && currentImage && (
            <img src={salonDir + currentImage} draggable="false" />
            )}
        <div id="dots-container">
          {loading && salonImages.length > 0 &&
            salonImages.map((slide, index) => (
              <div
                key={index}
                className={currentIndex === index ? 'dot active' : 'dot'}
                ref={dot}
                onClick={() => goToSlide(index)}
              >
                <i className="fa-solid fa-circle-dot"></i>
              </div>
            ))}
        </div>
      </div>
      {salonImages.length > 0 && (
        <i id="right" className="fa-solid fa-angle-right" onClick={goNext}></i>
      )}
    </div>
  );
}
