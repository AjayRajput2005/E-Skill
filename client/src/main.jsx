import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import { UserProvider} from './context/user.context.jsx'
import { TasksProvider } from './context/Task.context.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <UserProvider>
      <TasksProvider>
    <BrowserRouter>
    <App />
    </BrowserRouter>
     </TasksProvider>
    </UserProvider>
  </React.StrictMode>,
)
