import { useEffect, useState } from 'react';
import { Pie } from 'react-chartjs-2';
import { fetchMasterAppointments } from '../../service/MasterAppointmentsService';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function TopServicesChart({ masterId }) {
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    fetchMasterAppointments(masterId).then(data => {
      const past = data.pastAppointments || [];

      const serviceCount = {};
      past.forEach(app => {
        const name = app.serviceName;
        serviceCount[name] = (serviceCount[name] || 0) + 1;
      });

      const entries = Object.entries(serviceCount).sort((a, b) => b[1] - a[1]).slice(0, 5);

      if (entries.length > 0) {
        setChartData({
          labels: entries.map(([name]) => name),
          datasets: [{
            data: entries.map(([_, count]) => count),
            backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#8BC34A', '#FF9800']
          }]
        });
      } else {
        setChartData(null);
      }
    });
  }, [masterId]);

  return (
    <div>
      <h3 className="service-h">Top Services</h3>
      {chartData ? (
        <Pie data={chartData} key={masterId + '-services'} />
      ) : (
        <p className="service-h">No completed appointments yet</p>
      )}
    </div>
  );
}
