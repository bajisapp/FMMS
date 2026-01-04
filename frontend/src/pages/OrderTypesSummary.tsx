import React from 'react';
import {
  BiRestaurant,
  BiShoppingBag,
  BiMobileAlt,
} from 'react-icons/bi';

interface OrderType {
  id: number;
  type: string;
  count: number;
  percentage: number;
  icon: JSX.Element;
}

const OrderTypesSummary: React.FC = () => {
  const orderTypes: OrderType[] = [
    {
      id: 1,
      type: 'Dine-in',
      count: 40,
      percentage: 65,
      icon: <BiRestaurant size={22} />,
    },
    {
      id: 2,
      type: 'Take-away',
      count: 10,
      percentage: 20,
      icon: <BiShoppingBag size={22} />,
    },
    {
      id: 3,
      type: 'Online',
      count: 20,
      percentage: 35,
      icon: <BiMobileAlt size={22} />,
    },
  ];

  return (
    <div className="bgcard p-3">
      <h6 className="mb-3">Order Types</h6>

      <table className="table align-middle mb-0">
        <tbody>
          {orderTypes.map((order) => (
            <tr key={order.id}>
              {/* LEFT: ICON + TYPE */}
              <td style={{ width: '50%' }}>
                <span className="me-2 text-dark">
                  {order.icon}
                </span>
                <strong>{order.type}</strong>
              </td>

              {/* CENTER: PROGRESS BAR */}
              <td style={{ width: '25%' }}>
                <div className="progress" style={{ height: '8px' }}>
                  <div
                    className="progress-bar bg-dark"
                    role="progressbar"
                    style={{ width: `${order.percentage}%` }}
                  />
                </div>
              </td>

              {/* RIGHT: COUNT */}
              <td
                style={{ width: '20%' }}
                className="text-end fw-semibold"
              >
                {order.count}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OrderTypesSummary;
