import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'

// ==============================
// importing all the components
// ==============================
import { App } from './App.jsx'
import { PastPapers } from './Pages/PastPapers/pastPaper.jsx'
import { Login } from './Pages/Login/login.jsx'
import { Register } from './Pages/Register/register.jsx'
import { AppContextProvider } from './Context/context.jsx'
import { ContributorCheck } from './Pages/Contribute/contributor_check.jsx'
import { PreviewPaper } from './Pages/Preview/preview.jsx'
import { ForgetPass } from './Pages/ForgetPassword/forgetPass.jsx'
import { ChangeAccountType } from './Pages/changeAccountType/changeAccountType.jsx'
import { SA_Check } from './Pages/SuperAdmin/SA_check.jsx'
import { ContactUs } from './Pages/ContactUs.jsx/contactUs.jsx'
import { RegGuide } from './Components/RegGuide/regGuide.jsx'
import { NotFound } from './Pages/404Page/notFound.jsx'


const allRoutes = createBrowserRouter([{
  path: "/",
  element: <App />
},
{
  path: "/pastpapers",
  element: <PastPapers />
},
{
  path: "/contribute",
  element: <ContributorCheck />
},
{
  path: "/contact-us",
  element: <ContactUs />
},
{
  path: "/auth/login",
  element: <Login />
},
{
  path: "/auth/register",
  element: <Register />
},
{
  path: "/paper/preview/:id",
  element: <PreviewPaper />
},
{
  path: "/forgot-password",
  element: <ForgetPass />
},
{
  path: "/change-account",
  element: <ChangeAccountType />
},
{
  path: "/auth/super-Admin",
  element: <SA_Check />
},
{
  path: "/reg/guide",
  element: <RegGuide />
},
{
  path: "*",
  element: <NotFound />
}])


createRoot(document.getElementById('root')).render(
  <AppContextProvider>
    <RouterProvider router={allRoutes} />
  </AppContextProvider>
)
