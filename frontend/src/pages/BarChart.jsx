import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

export default function BarChart() {
  const data = {
    labels: ['Pizza', 'Burger', 'Biryani', 'Juice', 'Coffee'],
    datasets: [
      {
        label: 'Total Orders',
        data: [320, 250, 400, 180, 220],
        backgroundColor: '#f3b941',

            // 👇 BAR STYLE
        borderRadius: 20,       // rounded corners
        barThickness: 25,       // fixed bar width (px)
        maxBarThickness: 30,    // max width limit
      },
    ],
  };

  return <Bar data={data} />;
}
