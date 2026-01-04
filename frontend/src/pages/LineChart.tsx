import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

export default function LineChart() {
  const data = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Food Orders',
        data: [120, 190, 110, 220, 210, 300, 280],
        borderColor: '#f3b941',
        tension: 0.4,
      },
      {
        label: 'Beverage Orders',
        data: [80, 180, 90, 180, 180, 260, 240],
        borderColor: '#333',
        tension: 0.4,
      },
    ],
  };

  return <Line data={data} />;
}
