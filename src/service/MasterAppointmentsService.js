export async function fetchMasterAppointments(masterId) {
    try {
      const response = await fetch(`http://localhost:8080/masters/${masterId}/appointments`);
      if (!response.ok) {
        throw new Error('Failed to fetch master appointments');
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching master appointments:', error);
      return { current: [], past: [] };
    }
  }
  