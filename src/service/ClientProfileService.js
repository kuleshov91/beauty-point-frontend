// export async function fetchClientProfile(id) {
//     const response = await fetch(`/api/client/${id}`);
//     return await response.json();
//   }
  
export async function fetchClientProfile(clientId) {
  const response = await fetch(`http://localhost:8080/clients/${clientId}/profile`);
  if (!response.ok) {
    throw new Error('Failed to fetch client profile');
  }
  return await response.json();
}
