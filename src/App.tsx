import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import DestinationPage from './pages/DestinationPage';
import FoodPage from './pages/FoodPage';
import TransportPage from './pages/TransportPage';
import HiddenGemsPage from './pages/HiddenGemsPage';
import UserReviewsPage from './pages/UserReviewsPage';
import SavePersonalizePage from './pages/SavePersonalizePage';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="destinations" element={<DestinationPage />} />
          <Route path="food" element={<FoodPage />} />
          <Route path="transport" element={<TransportPage />} />
          <Route path="gems" element={<HiddenGemsPage />} />
          <Route path="reviews" element={<UserReviewsPage />} />
          <Route path="save-personalize" element={<SavePersonalizePage />} />
          {/* Add more routes here as needed */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
