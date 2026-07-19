import {NavLink} from 'react-router'
import '../assets/css/Header.css'

function Header() {
    return (
        <header className="app-header shadow-sm">
            <nav className="navbar navbar-expand-md">
                <div className="container">
                    <a className="navbar-brand app-brand" href="/">
                        <span className="brand-dot"/>
                        Project Submission
                    </a>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#mainNav"
                        aria-controls="mainNav"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"/>
                    </button>

                    <div className="collapse navbar-collapse" id="mainNav">
                        <ul className="navbar-nav ms-auto align-items-center gap-1">
                            <li className="nav-item">
                                <NavLink
                                    to="/"
                                    end
                                    className={({isActive}) =>
                                        `nav-link app-nav-link${isActive ? ' active' : ''}`
                                    }
                                >
                                    Home
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink
                                    to="/ingestion"
                                    className={({isActive}) =>
                                        `nav-link app-nav-link${isActive ? ' active' : ''}`
                                    }
                                >
                                    Ingestion
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink
                                    to="/about"
                                    className={({isActive}) =>
                                        `nav-link app-nav-link${isActive ? ' active' : ''}`
                                    }
                                >
                                    About
                                </NavLink>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    )
}

export default Header
