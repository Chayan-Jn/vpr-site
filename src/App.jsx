import {createBrowserRouter,RouterProvider} from 'react-router-dom'

import HomePage from './HomePage'
import Services from './Services'
import Clients from './Clients'


const router = createBrowserRouter([
  {
    path:"/",
    element:<HomePage/>
  },
  {
    path:"/services",
    element:<Services/>
  },
  {
    path:"/clients",
    element:<Clients/>
  }
])
const App = ()=>{
  return <RouterProvider router={router}/>
}

export default App;