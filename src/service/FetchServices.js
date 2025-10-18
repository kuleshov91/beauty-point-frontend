const SERVICE_URL = 'http://localhost:8080/masters/services/'

const requestOptions = {
    method: "GET",
    headers: { "Allow-Access-Control-Origin": "*",
        "Content-Type": "application/json" }
}

export async function fetchServices(id) {
    const response = await fetch(SERVICE_URL + id, requestOptions);
    const services = await response.json();
    return services;
}