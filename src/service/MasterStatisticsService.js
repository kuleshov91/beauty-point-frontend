export async function fetchMasterStatistics(masterId) {
    const response = await fetch(`http://localhost:8080/masters/${masterId}/statistics`);
    if (!response.ok) throw new Error('Failed to fetch statistics');
    return await response.json();
  }