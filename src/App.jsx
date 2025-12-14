import {createBrowserRouter, RouterProvider} from "react-router-dom"
//import './App.css'
import HomeContainer from "./containers/home/HomeContainer"
import FeatureContainer from "./containers/features/FeatureContainer"
import WorkContainer from "./containers/work/WorkContainer"
import TestimonialsContainer from "./containers/testimonials/TestimonialsContainer"
import PriceContainer from './containers/price/PriceContainer'
import FaqContainer from './containers/faq/FaqContainer';

function App() {
  const routerRouting=createBrowserRouter([
    {
      path:'/',
      element:<HomeContainer />
    },
    {
      path:'/feature',
      element:<FeatureContainer />
    },
    {
      path:'/work',
      element:<WorkContainer />
    },
    {
      path:'/testimonials',
      element:<TestimonialsContainer />
    },
    {
      path:'/price',
      element:<PriceContainer />
    },
    {
      path:'/faq',
      element:<FaqContainer />
    }
  ])

  return (
    <>
    <RouterProvider router={routerRouting} />
    </>
  )
}

export default App
