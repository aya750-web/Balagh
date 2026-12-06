
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Explore from './pages/Explore';
import ReportDetails from './pages/ReportDetails';
import CreateReport from './pages/CreateReport';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/reports/:id" element={<ReportDetails />} />
        <Route path="/create-report" element={<CreateReport />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
