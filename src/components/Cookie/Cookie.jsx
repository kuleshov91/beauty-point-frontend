import './Cookie.css'
import { useRef } from 'react'

export default function Cookie() {

    const cookie = useRef();

    function accept() {
        cookie.current.style.visibility = "hidden";
    }
    
    function decline() {
        cookie.current.style.visibility = "hidden";
    }

    return(
        <div id="cookie" ref={cookie}>
            <span>We use cookies to enhance your browsing experience,
                serve personalized ads or content, and analyze our traffic.
                By clicking "Accept", you consent to our use of cookies. <a>Cookie Policy</a>
            </span>
            <div>
                <button id="accept" onClick={accept}>Accept</button>
                <button id="decline" onClick={decline}>Decline</button>
            </div>
        </div>
    )
}