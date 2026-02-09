import { useState } from "react";
import "./Register.css";
import { useNavigate, Link } from "react-router-dom";
import { register } from "../backenservices";




export const Register = () => {

    const [visiblePassword, setVisiblePassword] = useState(false)
    const [visibleCheck, setVisibleCheck] = useState(false)
    const [matchPassword, setMatchPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)

    const navigate = useNavigate()
    const [user, setUser] = useState({
        user_name: "",
        email: "",
        img: "",
        password: "",
        password2: ""
    })


    const clickPassword = (e) => {

        const { name } = e.currentTarget;
        if (name === "password") {
            setVisiblePassword(!visiblePassword);
        }
        if (name === "passwordCheck") {
            setVisibleCheck(!visibleCheck);
        }
    };


    const handleChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        })
        setMatchPassword(false)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!user.user_name || !user.email || !user.password) {
            alert("Username, email & password are required")
            return
        }
        if (user.password !== user.password2) {
            setMatchPassword(true)
            return
        }
        const { password2, ...userData } = user;
        setIsLoading(true)
        setMatchPassword(false)
        const response = await register(userData, navigate)
        if (response === false)
            setIsLoading(false)
    }

    return (
        <>
            <div className="container">
                <h1 className="text-title text-center text-light mb-4 ">Register</h1>
                {isLoading && (
                    <div className="modal-overlay">
                        <div className="modal-container">
                            <p>Loading...</p>
                            <div class="spinner-grow" role="status">
                                <span class="visually-hidden">Loading...</span>
                            </div>
                        </div>
                    </div>
                )}
                <form className="formContainer" onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label
                            htmlFor="Username"
                            className="form-label"
                        >Username
                        </label>
                        <input
                            type="Username"
                            className="form-control input-modifier"
                            id="Username"
                            name="user_name"
                            value={user.user_name}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="mb-3">
                        <label
                            htmlFor="Email"
                            className="form-label"
                        >Email address
                        </label>
                        <input
                            type="email"
                            className="form-control input-modifier"
                            id="Email"
                            name="email"
                            value={user.email}
                            onChange={handleChange}
                            aria-describedby="emailHelp"
                        />
                        <div id="emailHelp" className="" style={{ "color": "grey" }}>We'll never share your email with anyone else.</div>
                    </div>
                     <div className="mb-3">
                        <label
                            htmlFor="img"
                            className="form-label"
                        >Profile picture URL
                        </label>
                        <input
                            type="text"
                            className="form-control input-modifier"
                            id="img"
                            name="img"
                            value={user.img}
                            onChange={handleChange}
                        />
                    </div>

                    <label htmlFor="password" className="form-label">Password</label>
                    <div className="input-group mb-3">
                        <input
                            type={
                                visiblePassword ? (
                                    "text"
                                ) : (
                                    "password"
                                )
                            }
                            className="form-control input-modifier"
                            id="password"
                            name="password"
                            value={user.password}
                            onChange={handleChange}
                            aria-label="Recipient’s username"
                            aria-describedby="button-addon2"
                        />
                        <button
                            className="btn btn-outline-light"
                            type="button"
                            onClick={clickPassword}
                            name="password"
                            id="passwordButton">{
                                !visiblePassword ? (
                                    <i className="fa-solid fa-eye"></i>
                                ) : (
                                    <i className="fa-solid fa-eye-slash"></i>
                                )}
                        </button>
                    </div>

                    <label htmlFor="password2" className="form-label">Repeat your password</label>
                    <div className="input-group mb-3">

                        <input
                            type={
                                visibleCheck ? (
                                    "text"
                                ) : (
                                    "password"
                                )
                            }
                            className="form-control input-modifier"
                            id="password2"
                            name="password2"
                            value={user.password2}
                            onChange={handleChange}
                            aria-label="Recipient’s username"
                            aria-describedby="button-addon2"
                        />
                        <button
                            className="btn btn-outline-light"
                            onClick={clickPassword}
                            name="passwordCheck"
                            type="button"
                            id="passwordCheck">{
                                !visibleCheck ? (
                                    <i className="fa-solid fa-eye"></i>
                                ) : (
                                    <i className="fa-solid fa-eye-slash"></i>
                                )}
                        </button>
                    </div>
                    {/* {matchPassword &&
                        (<div >*Passwords doesnt match*</div>)} */}
                    <div>

                        {matchPassword &&
                            <p className="password-alert text-danger fw-semibold form-text mb-3">*Passwords doesnt match*</p>}
                    </div>

                    <div className="container-buttons">
                        <button type="submit" className="button-50">Register</button>
                        <Link to="/">
                            <button type="button" className="button-50">Login</button>
                        </Link>

                    </div>

                </form>

            </div>

        </>

    )
}