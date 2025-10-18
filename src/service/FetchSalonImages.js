const SALON_IMG_URL = 'http://localhost:8080/masters/salon-img/'

const requestOptions = {
    method: "GET",
    headers: { "Allow-Access-Control-Origin": "*",
        "Content-Type": "application/json" }
}

export async function fetchSalonImages(id) {
    const response = await fetch(SALON_IMG_URL + id, requestOptions);
    const salonImages = await response.json();
    return salonImages;
}