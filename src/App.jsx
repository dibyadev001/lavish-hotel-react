import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Suites from './pages/Suites';
import Dining from './pages/Dining';
import Wellness from './pages/Wellness';
import Experiences from './pages/Experiences';
import Contact from './pages/Contact';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="suites" element={<Suites />} />
          <Route path="dining" element={<Dining />} />
          <Route path="wellness" element={<Wellness />} />
          <Route path="experiences" element={<Experiences />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
