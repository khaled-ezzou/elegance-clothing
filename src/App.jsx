import {Routes, Route} from "react-router-dom";

import Navigation from './routes/navigation/navigation.component.jsx'
import Home from "./routes/home/home.component.jsx";
import Authentication from "./routes/authentication/authentication.component.jsx";

const Shop = () => {
    return(
        <h1>This is the SHOP</h1>
    );
}

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<Navigation/>}>
        <Route index element={<Home />} />  {/*index makes home route default to / route on first load*/}
        <Route path='shop' element={<Shop />}/>
        <Route path='auth' element={<Authentication />}/>
      </Route>
    </Routes>
  );
}

export default App



