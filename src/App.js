import logo from './logo.svg';
import './App.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Home from './Component/Home/Home';
import SignIn from './Component/SignIn/SignIn';
import Profile from './Component/Profile/Profile';
import Earn from './Component/Earn/Earn';
import Offers from './Component/Offers/Offers';
import Cashout from './Component/Cashout/Cashout';
import OAuthSuccess from './Component/OAuthSuccess';
import OAuthError from './Component/OAuthError';
import MyOffers from './Component/MyOffers/MyOffers';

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
        path:"/oauth-success",
        element:<OAuthSuccess />
      },
      {
        path:"/oauth-error",
        element:<OAuthError />
      },
      {
        path:"/my-offers",
        element:<MyOffers />
      },
    ]
    }
  ])
function App() {
  return (
    <AuthProvider>
      <div className="App">
         <RouterProvider router={routers}/>
      </div>
    </AuthProvider>
  );
}
export default App;
