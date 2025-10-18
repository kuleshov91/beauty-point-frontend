import Header from '../Header/Header'
import './UpperMain.css'
import mainImage from '/img/main-woman.png'
import { useNavigate } from 'react-router-dom'

export default function UpperMain() {

    let navigate = useNavigate(); 
    const routeChange = () => { 
        let path = `/search`; 
        navigate(path);
    }

    return(
    <div id="main-div">
        <Header />
        <div id="container">
            <div>
                <h2 className="white-h2">Find beauty service</h2>
                <h2 className="light-h2">next to your home</h2>
                <button id="main-button" onClick={routeChange}>Find Service</button>
            </div>
            <div id="main-image">
                <img src={mainImage} draggable="false"></img>
            </div>
        </div>
    </div>
    )
}