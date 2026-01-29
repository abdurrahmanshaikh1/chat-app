import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
import { Provider } from "./components/ui/provider"
import AppRouter from './router/AppRouter'

createRoot(document.getElementById('root')).render(
    <Provider>
      <AppRouter />
    </Provider>
)
