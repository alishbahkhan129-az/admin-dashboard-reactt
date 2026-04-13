import { useLocation } from "react-router-dom"; //  current url path ko access krny ky liye useLocation hook ka use //
import React, {useState} from 'react'; // user ka input (search query) ko manage krny ky liye useState hook ka use //
function Navbar() {
    const [query, setQuery] = useState(""); //query variable jo user searchbar mien type krega, or setQuery usy update ky liye
    const location = useLocation(); // current path check
    const isDashboard = location.pathname === "/"; // boolean check apply agr mera path"/" yani home,dashboard tou yeh true hoga or navbar mien search bar show hoga, agr path kuch aur hoga tou false hoga or search bar hide hoga
    const handleSearch = (e) => { // search input change hone py handleSearch function call hoga, or query state update hogi
        setQuery(e.target.value);
    }
  return (
    <div className="navbar">
        {isDashboard && ( // conditional rendering use yani mien agr homepage prhu tbhi yeh neechy wala code true hoga wrna navbar khali rhey
            <>
             <h3>Dashboard</h3>
        <div className='search-container'style={{textAlign: 'right'}}>
        <input // controlled component yani input ka value query state se control hoga, or onChange event se query update hogi
         type="text"
        className="search-input"
        placeholder="Search..."
        value={query}
        onChange={(e)=>setQuery(e.target.value)} // jb bh mien aik aik letter type krungi yeh mera function query ki state ko bdl dega
        />
        <p style={{color: "#888" ,fontSize: '12px', marginTop: '5px'}}>searching for: <span style={{color: 'white'}}>{query} 
            </span></p> 
        </div>
        </>
        )}
   </div>
 );
}
export default Navbar;

//<p>yeh 
// search query ko display krne ky liye hay, yani jb user search bar mien kuch type krega tou yeh nichey show hoga "searching for: user ka input" or yeh line bhi conditional rendering ka part hay search query sirf dashboard pr show hogi, agr user kisi aur page pr hoga tou yeh line show ni hogi
// <> or </> yeh React Fragment hayreact mien return ky ander aik hi parent element hona chahiye, or agar hum extra div nahi bnana chahte tou React Fragment ka use krte hain, yeh ek invisible wrapper ki tarah kaam karta