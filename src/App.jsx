import {createBrowserRouter,RouterProvider} from 'react-router-dom'

import HomePage from './HomePage'
import Services from './Services'
import Clients from './Clients'
import Portfolio from './Portfolio'
import './App.css'

const router = createBrowserRouter([
  {
    path:"/",
    element:<HomePage/>
  },
  {
    path: "/home",
    element: <HomePage />
  },
  {
    path:"/services",
    element:<Services/>
  },
  {
    path:"/clients",
    element:<Clients/>
  },
  {
    path:"/portfolio",
    element:<Portfolio/>
  }
])
const App = ()=>{
  return <RouterProvider router={router}/>
}

export default App;