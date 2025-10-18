import './Contact.css'

export default function Contact({icon, text}) {
    return(
        <div id="contact">
            <div><img src={icon}  draggable="false"></img></div>
            <span>{text}</span>        
        </div>
    )
}