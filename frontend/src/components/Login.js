import React, { useState } from 'react';

function Login({ onLogin, toggle }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (email && password) {
      onLogin({ name: 'Intern', email });
    } else {
      alert('Please fill in all fields.');
    }
  };

  return (
    <div className="form-container">
      <h2>Login</h2>
      <input type="email" placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;