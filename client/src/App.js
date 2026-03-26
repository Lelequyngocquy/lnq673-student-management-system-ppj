
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css'; // Import Bootstrap Icons
import './App.css';
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom';
import Navbar from './NavBar';
import Manage from './pages/Manage';
import StudentInfo from './pages/StudentInfo';
import Courses from './pages/Courses';
import Fees from './pages/Fees';
import Home from './pages/Home';
import UserSetting from './pages/UserSetting';
function App() {
  return (
    <div className="App">
      <Router>
        <Navbar/>
        <Routes>
          <Route path='/' exact Component={Home}/>
          <Route path='/manage' exact Component={Manage}/> 
          <Route path='/manage/student/:studentID' exact Component={StudentInfo}/>  
          <Route path='/courses' exact Component={Courses}/>
          <Route path='fees' exact Component={Fees}/>
          <Route path='/setting' exact Component={UserSetting}/>
        </Routes>
      </Router>
    </div>
  );
}

export default App;
