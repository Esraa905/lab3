import".app.css";
import layout from "./components/layout/";
import Allproducts from "./components/shop/allproducts";
import men from "./components/shop/men";
import women from "./components/shop";
import About from "./components/about";
import Home from "./components/home";
import shop from "./components/Shop";
import { createBrowserRouter, RouterProdider} from "react-router"
import Allproducts from "./Shop/Allproducts";
function App() {
  let router = createBrowserRouter([
    {
      path:"",
      element : <layout/>,
      children :[
        {index :true , element : <Home/>},
        {path : "about" , element : <About/>},
        {
          path :"shop",
          element: <Shop /> , 
          children : [
            {index : true , element : <Allproducts/>},
            {path : "men" , element:<Men/>},
            {path : "women" , element : <women/>},
          ],
        },
      ],
    },
  ]);

  return <RouterProdider router = {router}></RouterProdider>;

}
export default App;