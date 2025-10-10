import './App.css'
import Feed from './components/Feed';
import Login from './components/Login';
import Signup from './components/Signup';
import Profile from './components/Profile';
import { Provider } from 'react-redux';
import appStore from './utils/appStore';
import Body from './components/Body';
import { Toaster } from 'react-hot-toast';
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute';

function App() {

  return (
    <Provider store={appStore}>
      <Toaster position='top-center' />
      <BrowserRouter basename='/'>
        <Routes>
          <Route path="/" element={<Body />}>
            <Route path='/' element={
              <ProtectedRoute>
                <Feed />
              </ProtectedRoute>
            } />
            <Route path='/login' element={<Login />} />
            <Route path='/signup' element={<Signup />} />
            <Route path='/profile' element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } />
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
  )
}

export default App;