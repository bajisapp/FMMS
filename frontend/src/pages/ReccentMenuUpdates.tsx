import React from 'react';

interface MenuUpdate {
  id: number;
  itemName: string;
  category: string;
  price: number;
  status: 'Active' | 'Updated' | 'New';
  updatedAt: string;
}

const RecentMenuUpdates: React.FC = () => {
  const menuUpdates: MenuUpdate[] = [
    {
      id: 1,
      itemName: 'Grilled Fish',
      category: 'Seafood',
      price: 420,
      status: 'Updated',
      updatedAt: 'Today',
    },
    {
      id: 2,
      itemName: 'Cheeseburger',
      category: 'Western Food',
      price: 280,
      status: 'Updated',
      updatedAt: 'Yesterday',
    },
    {
      id: 3,
      itemName: 'Chocolate Cake',
      category: 'Desserts',
      price: 180,
      status: 'New',
      updatedAt: 'Today',
    },
    {
      id: 4,
      itemName: 'Cold Coffee',
      category: 'Beverage',
      price: 150,
      status: 'Updated',
      updatedAt: '2 days ago',
    },
     {
      id: 5,
      itemName: 'Masala Dhosai',
      category: 'Indian Food',
      price: 6,
      status: 'New',
      updatedAt: '2 days ago',
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return 'success';
      case 'Updated':
        return 'warning';
      case 'New':
        return 'dark';
      default:
        return 'secondary';
    }
  };

  return (
    <div className="bgcard p-3">
      <h6 className="mb-3">Recent Menu Updates</h6>

      <div className="table-responsive">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>#</th>
              <th>Item Name</th>
              <th>Category</th>
              <th>Price (₹)</th>
              <th>Status</th>
              <th>Updated</th>
            </tr>
          </thead>

          <tbody>
            {menuUpdates.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.itemName}</td>
                <td>{item.category}</td>
                <td>{item.price}</td>
                <td>
                  <span
                    className={`badge bg-${getStatusBadge(item.status)}`}
                  >
                    {item.status}
                  </span>
                </td>
                <td>{item.updatedAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentMenuUpdates;
