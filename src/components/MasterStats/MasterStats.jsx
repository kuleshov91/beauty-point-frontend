import TopServicesChart from './TopServicesChart';
import RevenueByMonthChart from './RevenueByMonthChart';
import BookingsByMonthChart from './BookingsByMonthChart';

export default function MasterStats({ masterId }) {
  return (
    <div>
      <h2 className="service-h">Statistics</h2>
      <hr></hr>
      <TopServicesChart masterId={masterId} />
      <hr></hr>
      <RevenueByMonthChart masterId={masterId} />
      <hr></hr>
      <BookingsByMonthChart masterId={masterId} />
    </div>
  );
}
