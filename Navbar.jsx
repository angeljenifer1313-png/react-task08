import React from "react";
import {Link} from "react-router-dom";
import UseNavigatepages from "./NavigatePages";
function Navbar(){
    return(
        <nav>
            <Link to={'/'}>Home</Link>
            {" | "}
            <Link to={'about'}>About</Link>
            {" | "}
            <Link to={'/login'}>Login</Link>
            {" | "}
        </nav>

        </Navigatepages
    )
}
export default Navbar;