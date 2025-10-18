const SCHEDULE_URL = 'http://localhost:8080/masters/schedule/'

const requestOptions = {
    method: "GET",
    headers: { "Allow-Access-Control-Origin": "*",
        "Content-Type": "application/json" }
}

export async function fetchSchedule(id) {
    const response = await fetch(SCHEDULE_URL + id, requestOptions);
    const schedule = await response.json();
    return schedule;
}