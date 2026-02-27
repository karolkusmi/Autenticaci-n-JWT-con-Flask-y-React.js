import React, { useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"

export const Home = () => {
	const navigate = useNavigate()

	useEffect(() => {
		const token = sessionStorage.getItem("token")
		if (token) {
			navigate("/private")
		}
	}, [navigate])

	return (
		<div className="container mt-5">
			<div className="row justify-content-center">
				<div className="col-md-8">
					<h1 className="text-center mb-4">Recetas rápidas</h1>
					<p className="text-center mb-4">
						Este es un sitio de recetas rápidas: regístrate, inicia sesión y entra a la zona privada para verlas.
					</p>
					<div className="row">
						<div className="col-md-6 mb-3">
							<div className="card">
								<div className="card-body">
									<h5 className="card-title">¿No tienes cuenta?</h5>
									<p className="card-text">Crea un usuario nuevo con tu correo y una contraseña.</p>
									<Link to="/signup" className="btn btn-primary w-100">
										Ir a registro
									</Link>
								</div>
							</div>
						</div>
						<div className="col-md-6 mb-3">
							<div className="card">
								<div className="card-body">
									<h5 className="card-title">Ya tengo cuenta</h5>
									<p className="card-text">Inicia sesión con tus datos para ver la zona privada.</p>
									<Link to="/login" className="btn btn-success w-100">
										Ir a login
									</Link>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};