import './App.css'
import Feed from './components/Feed';
import Login from './components/Login';
import Signup from './components/Signup';
import Profile from './components/Profile';
import { Provider, useSelector } from 'react-redux';
import appStore from './utils/appStore';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Body from './components/Body';
import { Toaster } from 'react-hot-toast';

function App() {

  return (
    <Provider store={appStore}>
      <Toaster position='top-right' />
      <BrowserRouter basename='/'>
        <Routes>
          <Route path="/" element={<Body />}>
            <Route path='/' element={<RequireAuth><Feed /></RequireAuth>} />
            <Route path='/login' element={<Login />} />
            <Route path='/signup' element={<Signup />} />
            <Route path='/profile' element={<RequireAuth><Profile /></RequireAuth>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
  )
}

export default App;

function RequireAuth({ children }) {
  const user = useSelector((state) => state.user);
  if (!user) return <Navigate to="/login" replace />;
  return children;
}