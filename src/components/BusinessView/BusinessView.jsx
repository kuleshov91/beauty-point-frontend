import './BusinessView.css'
import calendar from '/img/calendar.png'

export default function BusinessView() {
    return(
        <div id="business-container">
            <div>
                <h2>Do you have your own beauty business?<br></br>
                    Take it to the next level!</h2>
                <span>Beauty Point helps salons and beauty professionals increase brand awareness,
                     get new clients and simplify work with regular ones, for free!</span>
                <div id="buttons">
                    <button id="manager">I'm the salon manager</button>
                    <button id="artist">I'm a private beauty artist</button>
                </div>
            </div>
            <div id="calendar"><img src={calendar}  draggable="false"></img></div>
        </div>
    )
}