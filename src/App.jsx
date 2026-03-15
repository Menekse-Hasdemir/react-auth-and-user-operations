import React from 'react';
import './index.css';
import LoginForm from './components/LoginForm';
import Header from './components/Header';
import FriendsList from './components/FriendsList';
import AddFriend from './components/AddFriend';
import { Switch, Route } from 'react-router-dom';
import { AuthContextProvider } from './contexts/AuthContext.jsx';
import PrivateRoute from './components/PrivateRoute';

function App() {
  return (
    <AuthContextProvider>
      <div className="App">
        <Header />
        <Switch>
          <Route exact path="/login" component={LoginForm} />
          <PrivateRoute exact path="/friends" component={FriendsList} />
          <PrivateRoute exact path="/friends/add" component={AddFriend} />
          <Route exact path="/" component={LoginForm} />
        </Switch>
      </div>
    </AuthContextProvider>
  );
}

export default App;
