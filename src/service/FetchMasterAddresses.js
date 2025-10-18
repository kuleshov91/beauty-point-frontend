export async function fetchMasterAddresses() {
  const response = await fetch('http://localhost:8080/masters/addresses');
  if (!response.ok) throw new Error('Ошибка при получении адресов мастеров');
  return await response.json();
}
