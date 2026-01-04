import React from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

function CategoryPieChart() {
  const data = {
    labels: ['Seafood', 'Western', 'Beverage', 'Desserts'],
    datasets: [
      {
        data: [35, 25, 20, 20],
        backgroundColor: [
          '#f3b941', // Seafood
          '#333333', // Western Food
          '#f2efdf', // Beverage
          '#f7da9f', // Desserts
        ],
        borderWidth: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    cutout: '85%', // donut style
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          boxWidth: 12,
          padding: 15,
        },
      },
    },
  };

  return <Doughnut data={data} options={options} />;
}

export default CategoryPieChart;
