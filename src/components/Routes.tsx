import { Routes, Route } from 'react-router'
import Home from './Home'
import About from './About'
import Ingestion from './Ingestion'

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ingestion" element={<Ingestion />} />
            <Route path="/about" element={<About />} />
        </Routes>
    )
}

export default AppRoutes
