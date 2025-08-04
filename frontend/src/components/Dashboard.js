import React from 'react';

function Dashboard({ user, logout }) {
  const referralCode = 'INTN2025';
  const rewardPoints = 120;

  return (
    <div className="dashboard">
      <h2>Welcome, {user.name}</h2>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Referral Code:</strong> {referralCode}</p>
      <p><strong>Reward Points:</strong> {rewardPoints}</p>
      <div className="actions">
        <button onClick={() => alert("Thank you for your donation!")}>Donate</button>
        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}

export default Dashboard;