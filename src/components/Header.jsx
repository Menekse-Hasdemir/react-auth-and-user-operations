import React from 'react';
import { useHistory } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function Header() {
  const history = useHistory();

  const { isLoggedIn, logout } = useAuth();

  const handleLogout = () => {
    logout();
    history.push('/login');
  };

  return (
    <div>
      <div className="loginFormHeaderDiv">
        <div>
          <h1>FRIENDS DATABASE</h1>
        </div>
        <div className="loginFormHeaderButtonDiv">
          {!isLoggedIn ? (
            <button onClick={() => history.push('/login')}>LOGIN</button>
          ) : (
            <div>
              <button onClick={() => history.push('/friends')}>
                FRIENDS LIST
              </button>
              <button onClick={() => history.push('/friends/add')}>
                ADD FRIEND
              </button>
              <button onClick={handleLogout}>LOGOUT</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Header;
