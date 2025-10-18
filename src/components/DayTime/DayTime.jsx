import './DayTime.css'

export default function DayTime({startTime, endTime, weekDay}) {

    return(
        <div className="day-time">
            <span className="day">{weekDay}</span>
            <span className="time">{startTime + ' - ' + endTime}</span>
        </div>
    )
}