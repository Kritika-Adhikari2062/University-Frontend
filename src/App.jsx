import React from 'react';
import Navbar from './components/Navbar';

function App() {
  return (
    <div>
      <Navbar />
      <main className="pt-24 px-20">
        {/* Baaki content yahan aauxa */}
        <h2 className="text-2xl font-semibold">Welcome to University Management System</h2>
      </main>
    </div>
  );
}

export default App;