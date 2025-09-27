import React from 'react'
import ReactDOM from 'react-dom'
import {
  BrowserRouter as Router,
  Route,
  Switch,
  Redirect,
} from 'react-router-dom'

import './style.css'
import Homescreen from './views/homescreen'
import Interactivrhazardmapanddashboard from './views/interactivrhazardmapanddashboard'
import Emergencyresponseandguidance from './views/emergencyresponseandguidance'
import Socialmediamonitoringdashboard from './views/socialmediamonitoringdashboard'
import Govtdataintegrationhub from './views/govtdataintegrationhub'
import Hazardreportsubmission from './views/hazardreportsubmission'
import Marineandenvironmentalmonitoring from './views/marineandenvironmentalmonitoring'
import NotFound from './views/not-found'

const App = () => {
  return (
    <Router>
      <Switch>
        <Route component={Homescreen} exact path="/homescreen" />
        <Route
          component={Interactivrhazardmapanddashboard}
          exact
          path="/interactivrhazardmapanddashboard"
        />
        <Route
          component={Emergencyresponseandguidance}
          exact
          path="/emergencyresponseandguidance"
        />
        <Route
          component={Socialmediamonitoringdashboard}
          exact
          path="/socialmediamonitoringdashboard"
        />
        <Route
          component={Govtdataintegrationhub}
          exact
          path="/govtdataintegrationhub"
        />
        <Route component={Hazardreportsubmission} exact path="/" />
        <Route
          component={Marineandenvironmentalmonitoring}
          exact
          path="/marineandenvironmentalmonitoring"
        />
        <Route component={NotFound} path="**" />
        <Redirect to="**" />
      </Switch>
    </Router>
  )
}

ReactDOM.render(<App />, document.getElementById('app'))
