import Cookie from '../components/Cookie/Cookie.jsx'
import UpperMain from '../components/UpperMain/UpperMain.jsx'
import Categories from '../components/Categories/Categories.jsx'
import BestChoice from '../components/BestChoice/BestChoice.jsx'
import ServiceWork from '../components/ServiceWork/ServiceWork.jsx'
import MobileApp from '../components/MobileApp/MobileApp.jsx'
import BusinessView from '../components/BusinessView/BusinessView.jsx'
import Footer from '../components/Footer/Footer.jsx'
import {serviceWorks} from '../data.js'
 
export default function Home() {
    return (
        <>
            <Cookie />
            <UpperMain />
            <Categories />
            <h2 className='header-dark'>Best choice of the week</h2>
            <BestChoice />
            <h2 className='header-dark'>How the service works</h2>
            <div id="service-works">
                {serviceWorks.map(serviceWork => (<ServiceWork key={serviceWork.text} {...serviceWork}/>))}
            </div>
            <MobileApp />
            <BusinessView />
            <Footer />
        </> 
    )    
}