import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { tokenCheck } from "../backenservices"
import "./profile.css";

export const Profile = () => {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(true)
    const [user, setUser] = useState(null)
    const [userProfile, setUserProfile] = useState({})

    const checkToken = async () => {
        const response = await tokenCheck()
        if (response) {
            setUser(response)
            setUserProfile(response)
            setLoading(false)
        } else {
            navigate("/")
        }

    }

    console.log(userProfile);
    


    useEffect(() => {
        if (!localStorage.getItem("token")) {
            setTimeout(() => {
                navigate("/")

            }, 1000)
        } else {
            checkToken()
        }
    }, [])
    return (
        <>
            {loading === true ? (
                <div className="text-center m-5">
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            ) : (
                <div className="container">
                    <div className="profile-container mt-3">
                        <h2 className="text-title text-center text-light mt-3">
                            Welcome
                        </h2>

                        <div className="img-container">
                            <img
                                src={userProfile.img ? (userProfile.img):("https://preview.redd.it/2mhrqnmb7s941.jpg?width=640&crop=smart&auto=webp&s=eb0d3c670db7c68a4ba5c5c3a9a4868b2c4b54dd")}
                                alt="Profile picture"
                            />
                        </div>

                        <h1 className="text-title text-center text-light mt-4 mb-4">
                            {userProfile.user_name}
                        </h1>
                        <p className="text-small text-light text-center">hagas lo que hagas no intentes arrastrar la imagen fuera de su contenedor porfis </p>
                    </div>
                </div>

            )}
        </>

    )
}