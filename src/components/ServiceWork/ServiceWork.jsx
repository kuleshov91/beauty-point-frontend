import './ServiceWork.css'

export default function ServiceWork(props) {
    const color = {
        backgroundColor:props.color
    }
    return(
        <div id="service-work-container">
            <div id="number" style={color}><span>{props.number}</span></div>
            <div id="text">{props.text}</div>
            <div id="description">{props.description}</div>
        </div>
    )
}