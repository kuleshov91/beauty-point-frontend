import { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { fetchMasterAppointments } from '../../service/MasterAppointmentsService';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function BookingsByMonthChart({ masterId }) {
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    fetchMasterAppointments(masterId).then(data => {
      const past = data.pastAppointments || [];

      const bookingsByMonth = {};
      past.forEach(app => {
        const date = new Date(app.bookingDate);
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        bookingsByMonth[monthKey] = (bookingsByMonth[monthKey] || 0) + 1;
      });

      const entries = Object.entries(bookingsByMonth).sort();

      if (entries.length > 0) {
        const total = entries.reduce((sum, [, count]) => sum + count, 0);
        if (total > 0) {
          setChartData({
            labels: entries.map(([month]) => month),
            datasets: [{
              label: 'Bookings',
              data: entries.map(([_, count]) => count),
              backgroundColor: '#2196F3'
            }]
          });
        } else {
          setChartData(null);
        }
      } else {
        setChartData(null);
      }
    });
  }, [masterId]);

  return (
    <div>
      <h3 className="service-h">Bookings by Month</h3>
      {chartData ? (
        <Bar
          data={chartData}
          key={masterId + '-bookings-bar'}
          options={{
            responsive: true,
            plugins: {
              legend: { display: false },
              title: { display: false }
            },
            scales: {
              y: { beginAtZero: true }
            }
          }}
        />
      ) : (
        <p className="service-h">No completed appointments yet</p>
      )}
    </div>
  );
}
