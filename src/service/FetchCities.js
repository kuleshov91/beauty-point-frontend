export async function fetchCities() {
    const response = await fetch('http://localhost:8080/cities');
    const data = await response.json();
    return data;
  }
  
  