const MASTER_URL = 'http://localhost:8080/masters/'

const requestOptions = {
    method: "GET",
    headers: { "Allow-Access-Control-Origin": "*",
        "Content-Type": "application/json" }
}

export async function fetchMasterProfile(id) {
    const response = await fetch(MASTER_URL + "profile/" + id, requestOptions);
    const master = await response.json();
    return master;
}
  
export async function updateMasterProfile(id, data) {
  const response = await fetch(MASTER_URL + id, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });

  if (!response.ok) {
    throw new Error('Ошибка при обновлении профиля');
  }

  return await response.json();
}

export async function updateMasterServices(masterId, serviceList) {
  const response = await fetch(`http://localhost:8080/masters/${masterId}/services`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(serviceList)
  });

  if (!response.ok) {
    throw new Error('Ошибка при обновлении списка услуг');
  }

  return response.json();
}

  