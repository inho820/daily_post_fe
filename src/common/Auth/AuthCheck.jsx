import React, {useEffect} from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import axios from 'axios';

import * as AuthActions from '../../stores/modules/auth';

const AuthCheck = ({ children }) => {
    const user = useSelector(state => state.auth.user);
    console.log(user);

    const dispatch = useDispatch();

    useEffect(() => {
        refresh();
    }, []);

    const refresh = async () => {
        try {
             const refreshToken = localStorage.getItem('refreshToken');
            const { data } = await axios.post(
            `${process.env.REACT_APP_API_URL}/api/auth/refresh`,
            { refreshToken },
            { headers: { Authorization: `Bearer ${refreshToken}` } }
          );
          const { accessToken, refreshToken: newRefresh } = data.data;
          localStorage.setItem('accessToken', accessToken);
          localStorage.setItem('refreshToken', newRefresh);
          const res = await dispatch(AuthActions.me());
          console.log(res.data);
        } catch (e) {
            console.log(e);
        }
    }

    if(!user && (window.location.pathname !== '/' && window.location.pathname !== '/login' && window.location.pathname !== '/register')){
        window.location.href = '/login';
    }else{
        console.log('z')
        return children;
    }

}

export default AuthCheck;