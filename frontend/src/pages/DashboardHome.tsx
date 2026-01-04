import React, {useEffect, useState} from 'react'
import { 
  BiGridAlt, 
  BiFoodMenu, 
  BiPackage,
  BiLogOut,
  BiUser
} from "react-icons/bi"; 
import LineChart from './LineChart';
import BarChart from './BarChart';
import CategoryPieChart from './CategoryPieChart';
import RecentMenuUpdates from './ReccentMenuUpdates';
import OrderTypesSummary from './OrderTypesSummary';
import { jwtDecode } from "jwt-decode";

const DashboardHome = () => {

 const [user, setUser] = useState(null);

useEffect(() => {
  const token = localStorage.getItem("token");

  if (token) {
    try {
      const decoded = jwtDecode(token);

      setUser({
        email: decoded.sub // 👈 comes from JWT
      });
    } catch (err) {
      console.error("Invalid token");
      localStorage.removeItem("token");
    }
  }
}, []);


  return (
    <div className='row bgcolordashboard'>
        <div className='row'>
          <div className="col-md-12 mb-3">
  <div className="bgcard">
   <h5>
  Welcome, <strong>{user?.email}</strong> 👋
</h5>
<p className="text-muted mb-0">{user?.email}</p>
  </div>
</div>
        </div>
      <div className='row'>
      <div className='col-md-3'>
           <div className='bgcard d-flex align-items-center gap-3'>
         <div className="icon-circle">
        <BiGridAlt size={32} />
      </div>
      <div className="dash-text">
        <span>Total Categories</span>
        <h5>6</h5>
      </div>
   
       </div>
       </div>
       <div className='col-md-3'>
           <div className='bgcard d-flex align-items-center gap-3'>

                 <div className="icon-circle">
        <BiFoodMenu size={32} />
      </div>
      <div className="dash-text">
        <span>Total Menu Items</span>
        <h5>42</h5>
      </div> 
           
       </div>
       </div>
      <div className='col-md-3'>
           <div className='bgcard d-flex align-items-center gap-3'>

            
                 <div className="icon-circle">
        <BiPackage size={32} />
      </div>
      <div className="dash-text">
        <span>Total soft drinks</span>
        <h5>80</h5>
      </div>  
            
       </div>
       </div>
     <div className='col-md-3'>
           <div className='bgcard d-flex align-items-center gap-3'>
               <div className="icon-circle">
        <BiUser size={32} />
      </div>
      <div className="dash-text">
        <span>Total staff working</span>
        <h5>10</h5>
      </div>  
            
       </div>
       </div>
       </div>
       <div className='row mt-3'>
        <div className='col-md-6'>
            <div className='bgcard'>
            <h6>Line Chart about order food and drinks beverage</h6>
            <LineChart />
            </div>
        </div>
             <div className='col-md-6'>
            <div className='bgcard'>
            <h6>Bar Chart about order food and drinks beverage</h6>
            <BarChart />
            </div>
        </div>
       </div>
        <div className='row mt-3'>
         
            <div className='col-md-6'>
            
                <RecentMenuUpdates />
            </div>
                  <div className='col-md-3'>
               <OrderTypesSummary />
                
            </div>      <div className='col-md-3'>
                 <div className='bgcard'>
                    <h6>Top Category '</h6>
                    <CategoryPieChart />
                    </div>
                
            </div>
        </div>
    </div>
  )
}

export default DashboardHome
