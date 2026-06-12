import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setActivePage } from '../redux/slices/navigationSlice';

const useReduxRouterSync = () => {
  const location = useLocation();
  const dispatch = useDispatch();

  useEffect(() => {
    const path = location.pathname === '/' ? 'home' : location.pathname.substring(1);
    // Support nested paths if needed, but for SPA simple mapping usually works
    const pageName = path.split('/')[0] || 'home';
    dispatch(setActivePage(pageName));
    
    // Scroll to top on route change
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location, dispatch]);
};

export default useReduxRouterSync;
