import { useState } from "react"
import { useNavigate } from "react-router-dom"

export const Login = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const navigate = useNavigate()

    const handleSubmit = async (event) => {
        event.preventDefault()
        setError("")
        try {
            const backendUrl = import.meta.env.VITE_BACKEND_URL
            const response = await fetch(backendUrl + "/api/token", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            })
            const data = await response.json()
            if (!response.ok) {
                setError(data.msg || "Credenciales incorrectas")
                return
            }
            sessionStorage.setItem("token", data.token)
            navigate("/private")
        } catch (error) {
            setError("No se pudo conectar con el servidor")
        }
    }

    return (
        <div className="container mt-5">
            <h2>Inicio de sesión</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Correo</label>
                    <input
                        type="email"
                        className="form-control"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label">Contraseña</label>
                    <input
                        type="password"
                        className="form-control"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                    />
                </div>
                <button type="submit" className="btn btn-primary">Entrar</button>
            </form>
            {error && <div className="alert alert-danger mt-3">{error}</div>}
        </div>
    )
}

