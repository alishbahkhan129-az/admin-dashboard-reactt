//app.js the main
import { BrowserRouter, Routes, Route } from "react-router-dom"; // yeh library website mien page bnany aur aik page sy dusrey page pr jaaney ky liye zaruri hay//
// components ko import krdiya
import Reports from "./pages/Reports"; 
import Settings from "./pages/Settings";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import "./App.css"; // phr mene css file import ki hay taaky design apply hosky
function App() { // yeh parent component hay (MAIN)
  return ( // (the structure) real UI start
  //yeh pury app ko wrap krny ky liye hay/ browser ky URL py nazar rkhega agr yeh ni tou routing kaam ni krti//
     <BrowserRouter>
      <div className="app"> 
        <Sidebar />
        <div className="main-content">
          <Navbar /> 
          <Routes> 
               <Route path="/" element={<Dashboard />} />
               <Route path="/users" element={<Users />} />
               <Route path="/reports" element={<Reports />} />
               <Route path="/settings" element={<Settings />} />
          </Routes> 
        </div>
      </div>
    </BrowserRouter>
  )};
export default App;
//navbar or sidebar fixed hay hr page pr isilye routes sy bhae hay
//conditional rendering ends (imp) from 19 to 24
