import { Routes, Route } from 'react-router'
import Home from './Home'
import Ingestion from './Ingestion'

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ingestion" element={<Ingestion />} />
        </Routes>
    )
}

export default AppRoutes
