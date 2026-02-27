import { Link, useNavigate } from "react-router-dom";

export const Navbar = () => {
	const navigate = useNavigate()
	const token = typeof window !== "undefined" ? sessionStorage.getItem("token") : null

	const handleLogout = () => {
		sessionStorage.removeItem("token")
		navigate("/login")
	}

	return (
		<nav className="navbar navbar-light bg-light">
			<div className="container">
				<Link to="/">
					<span className="navbar-brand mb-0 h1">Página de inicio</span>
				</Link>
				<div className="ml-auto d-flex gap-2">
					{!token && (
						<>
							<Link to="/signup" className="me-2">
								<button className="btn btn-outline-primary">Registro</button>
							</Link>
							<Link to="/login" className="me-2">
								<button className="btn btn-primary">Login</button>
							</Link>
						</>
					)}
					{token && (
						<button className="btn btn-danger" onClick={handleLogout}>
							Cerrar sesión
						</button>
					)}
				</div>
			</div>
		</nav>
	);
};