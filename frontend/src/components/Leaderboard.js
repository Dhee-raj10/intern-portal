import React from 'react';

const dummyLeaders = [
  { name: "Aditi", points: 300 },
  { name: "Rahul", points: 280 },
  { name: "Dheeraj", points: 250 },
];

function Leaderboard() {
  return (
    <div className="page">
      <h2>Leaderboard</h2>
      <ul>
        {dummyLeaders.map((leader, i) => (
          <li key={i}>{i + 1}. {leader.name} - {leader.points} points</li>
        ))}
      </ul>
    </div>
  );
}

export default Leaderboard;