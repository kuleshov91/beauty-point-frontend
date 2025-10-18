import { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { fetchMasterStatistics } from '../../service/MasterStatisticsService';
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

export default function RevenueByMonthChart({ masterId }) {
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    fetchMasterStatistics(masterId).then(stats => {
      const revenue = stats.revenueByMonth || {};

      const entries = Object.entries(revenue)
        .filter(([_, value]) => typeof value === 'number' && value > 0)
        .sort();

      console.log('Revenue entries:', entries);

      if (entries.length > 0) {
        setChartData({
          labels: entries.map(([month]) => month),
          datasets: [{
            label: 'Revenue (BYN)',
            data: entries.map(([_, value]) => value),
            backgroundColor: '#4CAF50'
          }]
        });
      } else {
        setChartData(null);
      }
    });
  }, [masterId]);

  const options = {
    responsive: true,
    plugins: {
      legend: { display: true },
      title: { display: false }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 10
        }
      }
    }
  };

  return (
    <div>
      <h3 className="service-h">Revenue by Month</h3>
      {chartData ? (
        <Bar
          data={chartData}
          key={masterId + '-revenue'}
          options={options}
        />
      ) : (
        <p className="service-h">No completed appointments yet</p>
      )}
    </div>
  );
}
