import Logo from '../Logo/Logo.jsx'
import Contact from '../Contact/Contact.jsx'
import SocialMedia from '../SocialMedia/SocialMedia.jsx'
import SiteMap from '../SiteMap/SiteMap.jsx'
import './Footer.css'
import {contacts, socialMedias} from '../../data.js'

export default function Footer() {
    return(
        <div id="footer">
            <div>
                <div id="logoAndInfo">
                    <Logo />
                    <div id="info">
                        <div id="contacts">
                            {contacts.map(contact => (<Contact key={contact.text} {...contact}/>))}
                        </div>
                        <div id="socialMedia">
                            <span>Follow us</span>
                            <div>
                                {socialMedias.map(icon => (<SocialMedia key={icon.icon} {...icon}/>))}  
                            </div>     
                        </div>
                    </div>
                </div>
                <SiteMap/>
            </div>
            <span id="copyright">Copyright &#169; 2024 Beauty Point, Inc.</span>
        </div>
    )
}