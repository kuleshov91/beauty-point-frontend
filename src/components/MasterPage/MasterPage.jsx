import './MasterPage.css'
import location from '/img/icons/location.png'
import star from '/img/icons/star.png'
import { useNavigate } from 'react-router-dom';
// import PhotoUploader from './PhotoUploader';

export default function MasterPage({id, name, secondName, city, rating, serviceTypes}) {

    let navigate = useNavigate(); 
    const routeChange = () => { 
        let path = `/profile`; 
        navigate(path, {state: {masterId: id}});
    }
    console.log("MasterPage rendered:", name);
    return (
        <div id="master-container" onClick={routeChange}>
            <div>
                <div id="master-photo"><img src={'/storage/' + id + '/main.jpg'} draggable="false"></img></div>
                <div id="description">
                    <span id="master-name">{name + (secondName ? " " + secondName : "")}</span>
                    <div>
                        <div id="location">
                            <img src={location} draggable="false"></img>
                            <span>{city}</span>
                        </div>
                        <div>
                            <img src={star} draggable="false"></img>
                            <span>{rating == 0 ? 'No reviews' : rating}</span>
                        </div>
                    </div>  
                </div>
            </div>
            <div>
                <span id="categories">{serviceTypes.map((service, index) => {
                    return service + (index < (serviceTypes.length - 1) ? ', ' : '');
                    })}</span>
            </div>
            {/* <PhotoUploader /> реализовать загрузку фото*/} 
        </div>
    )
}

