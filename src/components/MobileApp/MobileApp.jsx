import './MobileApp.css'
import googlePlay from '/img/google-play.png'
import appStore from '/img/app-store.png'
import phonesImg from '/img/langen-phones.png'

export default function MobileApp() {
    return(
        <div id="mobile-container">
            <div>
                <h2>Download the application BeautyPoint</h2>
                <ul>
                    <li>Find trusted beauty salons and private stylists near you</li>
                    <li>Convenient online registration and payment process</li>
                    <li>Save and earn money with discounts, cashback and referral system</li>
                </ul>
                <div id="mobile-stores">
                    <img src={appStore} draggable="false"></img>
                    <img src={googlePlay} draggable="false"></img>
                </div>
            </div>
            <div id="main-phone"><img src={phonesImg} draggable="false"></img></div>
        </div>
    )
}