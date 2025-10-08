import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import EmployeeManagement from './pages/EmployeeManagement';
import Attendance from './pages/Attendance';
import Leaves from './pages/Leaves';
import Performance from './pages/Performance';
import Reports from './pages/Reports';

function App() {
  return (
    <Router>
      <div className="App">
        <Switch>
          <Route exact path="/" component={Dashboard} />
          <Route path="/login" component={Login} />
          <Route path="/employees" component={EmployeeManagement} />
          <Route path="/attendance" component={Attendance} />
          <Route path="/leaves" component={Leaves} />
          <Route path="/performance" component={Performance} />
          <Route path="/reports" component={Reports} />
        </Switch>
      </div>
    </Router>
  );
}

export default App;