import './App.css'
import { Routes, Route, Navigate } from 'react-router-dom'
import MainHub from './pages/MainHub'
import LabsPortfolio from './pages/LabsPortfolio'
import ProductionsPortfolio from './pages/ProductionsPortfolio'
import NexusPortfolio from './pages/NexusPortfolio'
import Harjon from './pages/Harjon'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/harjon" replace />} />
      <Route path="/labs" element={<LabsPortfolio />} />
      <Route path="/productions" element={<ProductionsPortfolio />} />
      <Route path="/nexus" element={<NexusPortfolio />} />
      <Route path="/harjon" element={<Harjon />} />
    </Routes>
  )
}