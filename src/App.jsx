import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ProfilePage from "./pages/ProfilePage";
import NotFoundPage from "./pages/NotFoundPage";

const router = createBrowserRouter([
  {
    path: '/', 
    element: <HomePage/>,
    errorElement: <NotFoundPage />
  },
  {
    path: '/profile', 
    element: <ProfilePage />
  },
  {
    path: '*', 
    element: <NotFoundPage />
  }
]);

function App(){
  return <RouterProvider router={router}/>
}

export default App;