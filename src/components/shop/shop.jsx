import react from "react" ;
import {Link , Outlet } from "react-router";
export default function shop() {
<div style={{display: "flex"}}>
    <aside  style ={{width : "25%"}}>
        <ul>
            <li>
                <Link to={""} >All</Link>
            </li>
            <li>
                 <Link to={"men"} >men</Link>
            </li>
            <li>
                <Link to={"women"} >women</Link>

            </li>
        </ul>
    </aside>
    <section style ={{width:"70%"}}>
        <Outlet/>
    </section>
   
</div>
}