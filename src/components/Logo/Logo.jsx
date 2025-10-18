import logo from '/img/logos/logo-no-background.svg'
import './Logo.css'
import { useNavigate } from 'react-router-dom'

export default function Logo() {

    let navigate = useNavigate(); 
    const routeChange = () => { 
        let path = `/`; 
        navigate(path, {replace: true});
    }

    return(
        <div id="logo"><img src={logo} alt="logo" draggable="false" onClick={routeChange}></img></div>
    )
}