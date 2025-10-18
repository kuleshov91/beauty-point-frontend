import DayTime from '../DayTime/DayTime'
import './Schedule.css'
import { fetchSchedule } from '../../service/FetchSchedule'
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

export default function Schedule() {
    const [masterSchedule, setMasterSchedule] = useState(null);
    const [loading, setLoading] = useState(false);
    const location = useLocation();

    async function fetchData(id) {
        const responseJson = await fetchSchedule(id);
        setMasterSchedule(responseJson);
        setLoading(true);
    }

    useEffect( () => {
        let id = location.state.masterId;
        fetchData(id);
    }, [loading]);

    return(
        <div id="schedule-container">
            {/* <h2><i className="fa-solid fa-calendar-days"></i> Working hours</h2> */}
            <div>
                {loading && masterSchedule.map(schedule => <DayTime {...schedule}/>)}
            </div>
        </div>
    )
}