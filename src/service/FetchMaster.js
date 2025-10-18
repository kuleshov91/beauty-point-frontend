const MASTERS_URL = 'http://localhost:8080/masters'

const requestOptions = {
    method: "GET",
    headers: { "Allow-Access-Control-Origin": "*",
        "Content-Type": "application/json" }
}

export async function fetchMasters() {
    const response = await fetch(MASTERS_URL, requestOptions);
    const masters = await response.json();
    return masters;
}