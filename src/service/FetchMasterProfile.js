const MASTER_URL = 'http://localhost:8080/masters/profile/'

const requestOptions = {
    method: "GET",
    headers: { "Allow-Access-Control-Origin": "*",
        "Content-Type": "application/json" }
}

export async function fetchMasterProfile(id) {
    console.log("master id - " + id)
    const response = await fetch(MASTER_URL + id, requestOptions);
    const master = await response.json();
    return master;
}