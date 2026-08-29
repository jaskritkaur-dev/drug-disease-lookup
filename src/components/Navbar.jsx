function Navbar() {
    return (
        <nav className="navbar">
            <div className="navbar-inner">
                <div className="navbar-brand">
                    <div className="navbar-logo">
                        <span>+</span>
                    </div>

                    <span>Drug & Disease Lookup</span>
                </div>

                <div className="navbar-source">
                    <span className="navbar-source-dot"></span>
                    Trusted medical sources
                </div>
            </div>
        </nav>
    );
}

export default Navbar;