// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "./Transactions.css";

// const Transactions = () => {
//   const [transactions, setTransactions] = useState([]);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/api/transactions/mock-transactions");
//         setTransactions(res.data);
//       } catch (err) {
//         console.error("Error fetching transactions:", err);
//       }
//     };

//     fetchData();
//     const interval = setInterval(fetchData, 10000); // refresh every 10 sec
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="transactions-container">
//       <h2>📊 Real-Time Transactions</h2>

//       {transactions.length === 0 ? (
//         <p>Loading transactions...</p>
//       ) : (
//         <table>
//           <thead>
//             <tr>
//               <th>Transaction ID</th>
//               <th>Name</th>
//               <th>IP Address</th>
//               <th>Amount (₹)</th>
//               <th>Merchant</th>
//               <th>Location</th>
//               <th>Timestamp</th>
//               <th>Device Type</th>
//               <th>Fraud Detection</th>
//             </tr>
//           </thead>
//           <tbody>
//             {transactions.map((txn) => (
//               <tr key={txn.transaction_id} className={txn.fraud_detected ? "fraud-row" : ""}>
//                 <td>{txn.transaction_id}</td>
//                 <td>{txn.name}</td>
//                 <td>{txn.ip_address}</td>
//                 <td>{txn.amount}</td>
//                 <td>{txn.merchant}</td>
//                 <td>{txn.location}</td>
//                 <td>{txn.timestamp}</td>
//                 <td>{txn.device_type}</td>
//                 <td>{txn.fraud_detected ? "⚠️ Fraud" : "✅ Safe"}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// // };
// import React, { useState } from "react";
// import UserTransactions from "./UserTransactions";
// import {
//   FaChartBar,
//   FaExchangeAlt,
//   FaCog,
//   FaTachometerAlt,
//   FaUserCircle,
//   FaSignOutAlt,
//   FaQuestionCircle,
//   FaLock,
// } from "react-icons/fa";
// import "./Transactions.css";

// const Transactions = () => {
//   const handleLogout = () => {
//     if (window.confirm("Are you sure you want to logout?")) {
//       localStorage.clear();
//       window.location.href = "/login";
//     }
//   };

//   return (
//     <div className="dashboard-container">
//       {/* === SIDEBAR === */}
//       <aside className="sidebar">
//         <div className="user-section">
//           <FaUserCircle className="user-icon" />
//           <h3></h3>
//           <p></p>
//         </div>

//         <nav className="nav-menu">
//           <a href="/Userdashboard"><FaTachometerAlt /> Dashboard</a>
//           <a href="/Transactions" className="active"><FaExchangeAlt /> Transactions</a>
//           <a href="/Reports"><FaChartBar /> Reports</a>
//           <a href="/Help"><FaQuestionCircle /> Help & Support</a>
//           <a href="/Settings"><FaCog /> Settings</a>
//           <a href="/ChangePassword"><FaLock /> Change Password</a>
//         </nav>

//         <button className="logout-btn" onClick={handleLogout}>
//           <FaSignOutAlt /> Logout
//         </button>
//       </aside>

//       {/* === MAIN CONTENT === */}
//       <main className="transactions-page">
//         {/* === USER TRANSACTIONS COMPONENT === */}
//         <div>
//           <UserTransactions />
//         </div>
//       </main>
//     </div>
//   );
// };

// export default Transactions;

import React, { useState } from "react";
import UserTransactions from "./UserTransactions";
import {
  FaChartBar,
  FaExchangeAlt,
  FaCog,
  FaTachometerAlt,
  FaUserCircle,
  FaSignOutAlt,
  FaQuestionCircle,
  FaLock,
} from "react-icons/fa";
import "./Transactions.css";

const Transactions = () => {
  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.clear();
      window.location.href = "/login";
    }
  };

  return (
    <div className="dashboard-container">
      {/* === SIDEBAR === */}
      <aside className="sidebar">
        <div className="user-section">
          <FaUserCircle className="user-icon" />
          <h3></h3>
          <p></p>
        </div>

        <nav className="nav-menu">
          <a href="/Userdashboard"><FaTachometerAlt /> Dashboard</a>
          <a href="/Transactions" className="active"><FaExchangeAlt /> Transactions</a>
          <a href="/Reports"><FaChartBar /> Reports</a>
          <a href="/Help"><FaQuestionCircle /> Help & Support</a>
          <a href="/Settings"><FaCog /> Settings</a>
          <a href="/ChangePassword"><FaLock /> Change Password</a>
        </nav>

        <button className="logout-btn" onClick={handleLogout}>
          <FaSignOutAlt /> Logout
        </button>
      </aside>

      {/* === MAIN CONTENT === */}
      <main className="transactions-page">
        {/* === USER TRANSACTIONS COMPONENT === */}
        <div>
          <UserTransactions />
        </div>
      </main>
    </div>
  );
};

export default Transactions;





