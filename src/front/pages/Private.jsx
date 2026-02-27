import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

export const Private = () => {
    const [error, setError] = useState("")
    const navigate = useNavigate()

    useEffect(() => {
        const token = sessionStorage.getItem("token")
        if (!token) {
            navigate("/login")
            return
        }
        const loadPrivate = async () => {
            try {
                const backendUrl = import.meta.env.VITE_BACKEND_URL
                const response = await fetch(backendUrl + "/api/private", {
                    headers: {
                        Authorization: "Bearer " + token
                    }
                })
                if (!response.ok) {
                    sessionStorage.removeItem("token")
                    navigate("/login")
                    return
                }
            } catch (error) {
                setError("No se pudo conectar con el servidor")
            }
        }
        loadPrivate()
    }, [navigate])

    const recipes = [
        {
            title: "Ensalada fresca",
            description: "Lechuga, tomate, pepino y un poco de aceite de oliva.",
            time: "10 minutos",
            image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600"
        },
        {
            title: "Pasta rápida",
            description: "Pasta corta con salsa de tomate, ajo y queso rallado.",
            time: "20 minutos",
            image: "https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg?auto=compress&cs=tinysrgb&w=600"
        },
        {
            title: "Tostadas con aguacate",
            description: "Pan tostado con aguacate triturado, sal y limón.",
            time: "5 minutos",
            image: "https://images.pexels.com/photos/824635/pexels-photo-824635.jpeg?auto=compress&cs=tinysrgb&w=600"
        }
    ]

    return (
        <div className="container mt-5">
            <h2 className="mb-4">Recetas sencillas</h2>
            {error && <div className="alert alert-danger mb-4">{error}</div>}
            <div className="row">
                {recipes.map((recipe, index) => (
                    <div className="col-md-4 mb-3" key={index}>
                        <div className="card h-100">
                            <img
                                src={recipe.image}
                                className="card-img-top"
                                alt={recipe.title}
                                style={{ height: "200px", objectFit: "cover" }}
                            />
                            <div className="card-body d-flex flex-column">
                                <h5 className="card-title">{recipe.title}</h5>
                                <p className="card-text flex-grow-1">{recipe.description}</p>
                                <p className="text-muted">Tiempo: {recipe.time}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

