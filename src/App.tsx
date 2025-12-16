import React from 'react';
import { IonApp, IonRouterOutlet } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { Redirect, Route } from 'react-router-dom';

import '@ionic/react/css/core.css';

import Login from './pages/Login';
import Register from './pages/Register';
import Tasks from './pages/Tasks';
import CreateTask from './pages/CreateTask';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { TaskProvider } from './contexts/TaskContext';

function ProtectedRoute({ children, ...rest }: any) {
  const { user, loading } = useAuth();
  if (loading) return null;
  return (
    <Route
      {...rest}
      render={() => (user ? children : <Redirect to="/login" />)}
    />
  );
}

export default function App() {
  return (
    <IonApp>
      <AuthProvider>
        <TaskProvider>
          <IonReactRouter>
            <IonRouterOutlet>
              <Route path="/login" component={Login} exact />
              <Route path="/register" component={Register} exact />
              <ProtectedRoute path="/tasks">
                <Tasks />
              </ProtectedRoute>
              <ProtectedRoute path="/create">
                <CreateTask />
              </ProtectedRoute>
              <Route exact path="/">
                <Redirect to="/tasks" />
              </Route>
            </IonRouterOutlet>
          </IonReactRouter>
        </TaskProvider>
      </AuthProvider>
    </IonApp>
  );
}
