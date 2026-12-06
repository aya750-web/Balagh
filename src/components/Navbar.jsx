
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Megaphone, ArrowLeft } from 'lucide-react';

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const links = [
        { name: 'الرئيسية', href: '/', isRoute: true },
        { name: 'استكشف البلاغات', href: '/explore', isRoute: true },
        { name: 'كيف نعمل؟', href: '/#how-it-works', isRoute: false },
    ];

    return (
        <header className="navbar">
            <div className="container navbar-inner">

                <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
                    <span className="brand-icon">
                        <Megaphone size={22} />
                    </span>
                    <span>Balagh<span className="brand-dot">.</span></span>
                </Link>

                <nav className={`nav-links ${menuOpen ? 'active' : ''}`}>
                    {links.map((link) =>
                        link.isRoute ? (
                            <Link
                                key={link.name}
                                to={link.href}
                                onClick={() => setMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ) : (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setMenuOpen(false)}
                            >
                                {link.name}
                            </a>
                        )
                    )}
                </nav>

                <div className="nav-actions">
                    <Link to="/explore" className="nav-login">
                        تسجيل الدخول
                    </Link>

                    <Link to="/create-report" className="nav-cta">
                        قدّم بلاغاً <ArrowLeft size={16} />
                    </Link>
                </div>

                <button
                    className="menu-toggle"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="فتح القائمة"
                >
                    {menuOpen ? <X /> : <Menu />}
                </button>

            </div>
        </header>
    );
}

export default Navbar;
