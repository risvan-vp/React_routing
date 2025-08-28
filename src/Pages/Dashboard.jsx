import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../Components/Sidebar'; 
import './Dashboard.css'; 

const Dashboard = () => {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-content">
        <Outlet />
      </div>
    </div>
  );
};

export default Dashboard;
