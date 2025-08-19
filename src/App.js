import logo from './logo.svg';
import './App.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { HelmetProvider } from 'react-helmet-async';
import Home from './Component/Home/Home';
import SignIn from './Component/SignIn/SignIn';
import Profile from './Component/Profile/Profile';
import Earn from './Component/Earn/Earn';
import Offers from './Component/Offers/Offers';
import Cashout from './Component/Cashout/Cashout';
import MyOffers from './Component/MyOffers/MyOffers';
import FAQ from './Component/FAQ/FAQ';
import Contest from './Component/Contest/Contest';
import AboutUs from './Component/AboutUs/AboutUs';
import Contact from './Component/Contact/Contact';
import Terms from './Component/Terms/Terms';
import Privacy from './Component/Privacy/Privacy';
import Cookies from './Component/Cookies/Cookies';
import NotFound from './Component/NotFound/NotFound';

let routers=createBrowserRouter([
  {
    // path:"",
    // element:<MainLayouts/>,
    children:[
      {
        index:true,
        element:<Home/>
      },
      {
        path:"/",
        element:<Home/>
      },
      {
        path:"/signup",
        element:<SignIn/>
      },
      {
        path:"/signin",
        element:<SignIn/>
      },
      
      {
        path:"/Profile",
        element:<Profile/>
      },

      {
        path:"/Earn",
        element:<Earn/>
      },
    
      {
        path:"/offers",
        element:<Offers/>
      },
      {
        path:"/Cashout",
        element:<Cashout/>
      },

      {
        path:"/my-offers",
        element:<MyOffers />
      },
      {
        path:"/faq",
        element:<FAQ />
      },
      {
        path:"/contest",
        element:<Contest />
      },
      {
        path:"/about-us",
        element:<AboutUs />
      },
      {
        path:"/contact",
        element:<Contact />
      },
      {
        path:"/terms",
        element:<Terms />
      },
      {
        path:"/privacy",
        element:<Privacy />
      },
      {
        path:"/cookies",
        element:<Cookies />
      },
      {
        path:"*",
        element:<NotFound />
      },
    ]
    }
  ])
function App() {
  return (
    <HelmetProvider>
      <AuthProvider>
        <div className="App">
           <RouterProvider router={routers}/>
        </div>
      </AuthProvider>
    </HelmetProvider>
  );
}
export default App;
