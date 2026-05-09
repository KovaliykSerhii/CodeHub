import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Home from './pages/Home/Home';
import QuestionDetails from './pages/QuestionDetails/QuestionDetails';
import AskQuestion from './pages/AskQuestion/AskQuestion';
import Profile from './pages/Profile/Profile';
import Tags from './pages/Tags/Tags';
import Users from './pages/Users/Users';
import Companies from './pages/Companies/Companies';
import Settings from './pages/Settings/Settings';
import Help from './pages/Help/Help';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="question/:id" element={<QuestionDetails />} />
        <Route path="ask" element={<AskQuestion />} />
        <Route path="profile" element={<Profile />} />
        <Route path="tags" element={<Tags />} />
        <Route path="users" element={<Users />} />
        <Route path="companies" element={<Companies />} />
        <Route path="settings" element={<Settings />} />
        <Route path="help" element={<Help />} />
      </Route>
    </Routes>
  );
}

export default App;
