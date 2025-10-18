import MapSalonSlider from '../MapSalonSlider/MapSalonSlider';
import './MasterMapPage.css'
import locationImg from '/img/icons/location.png'
import star from '/img/icons/star.png'
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function MasterMapPage({id, name, secondName, city, rating, serviceTypes}) {
    const [isActive, setIsActive] = useState(true);
    
    let mainImg = '/storage/' + id + '/main.jpg';

    function setActive() {
        setIsActive(true);
    }

    function setUnactive() {
        setIsActive(false);
    }

    let navigate = useNavigate(); 
    const routeChange = () => { 
        if(isActive) {
            let path = `/profile`; 
            navigate(path, {state: {masterId: id}});
        } 
    }

    return(
        <div id="master-map-container" onClick={routeChange}>
            <div>
                <MapSalonSlider id={id} setActive={setActive} setUnactive={setUnactive}/>
                <div id="description">
                    <span id="master-name">{name + (secondName ? " " + secondName : "")}</span>
                    <div id="location">
                        <img src={locationImg} draggable="false"></img>
                        <span>{city}</span>
                    </div>
                    <span id="categories">{serviceTypes.map((service, index) => {
                        return service + (index < (serviceTypes.length - 1) ? ', ' : '');
                        })}</span>
                </div>
            </div>
        
            <div id="photo-rating">
                <div id="photo">
                    <img src={mainImg} draggable="false"></img>
                </div>
                <div id="rating">
                    <img src={star} draggable="false"></img>
                    <span>{rating == 0 ? '0' : rating}</span>
                </div>
            </div>
        </div>
    )
}