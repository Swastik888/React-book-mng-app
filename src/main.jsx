import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Contact from './components/Contact.jsx'
import Error from './components/Error.jsx'
import { createBrowserRouter , RouterProvider } from "react-router-dom"
import Bookdetails from './components/bookdetails.jsx'
import Demo from './components/demo_hooks.jsx'
import { lazy , Suspense } from 'react'
import Memo from './components/memo.jsx'


const About = lazy(()=>import ("./components/About.jsx"))

const appRouter = createBrowserRouter([
  {
    path : "/",
    element : <App />,
    errorElement : <Error />,
    children : [
  {
    path : "/about",
    element : <Suspense fallback = {<div>Loading....</div>}><About /></Suspense>,
  },

  {
    path : "/contact",
    element : <Contact />
  },

  {
    path : "/book/:id",
    element : <Bookdetails/>
  },

  {
    path : "/demo",
    element : <Demo/>
  },

  {
    path : "/memo",
    element : <Memo/>
  }
    ]
  }

  
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={appRouter}/>
  </StrictMode>,
)
