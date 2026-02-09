import React, { useEffect, useState } from "react"
import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import "./Home.css";
import { login } from "../backenservices.js";
import { Link, useNavigate } from "react-router-dom";

export const Home = () => {


	const { store, dispatch } = useGlobalReducer()

	const navigate = useNavigate()
	const [user, setUser] = useState({
		email: "",
		password: ""
	})
	const [visiblePassword, setVisiblePassword] = useState(false)
	const [visibleCheck, setVisibleCheck] = useState(false)
	const [loggingin, setLoggingin] = useState(false)

	const handleChange = (e) => {
		setUser({
			...user,
			[e.target.name]: e.target.value
		})
	}

	const clickPassword = (e) => {

		const { name } = e.currentTarget;
		if (name === "password") {
			setVisiblePassword(!visiblePassword);
		}
		if (name === "passwordCheck") {
			setVisibleCheck(!visibleCheck);
		}
	};

	const handleSubmit = async (e) => {
		e.preventDefault()
		if (!user.email || !user.password) {
			alert("email and password are required")
			setLoggingin(false)
			return
		}
		setLoggingin(true)
		const response = await login(user, navigate)
			if (response === false){
				setLoggingin(false)
			}


	}

	useEffect(() => {

	}, [])

	return (
		<div className="container mt-5">
			<h1 className="text-tile text-center text-light mb-5">Login</h1>
			{loggingin && (
				<div className="modal-overlay">
					<div className="modal-container">
						<p>Logging in...</p>
						<div class="spinner-grow" role="status">
							<span class="visually-hidden">Loading...</span>
						</div>
					</div>
				</div>
			)}
			<form className="formContainer" onSubmit={handleSubmit}>
				<div className="mb-3">
					<label
						htmlFor="loginEmail"
						className="form-label"
					>Email address
					</label>
					<input
						type="email"
						name="email"
						className="form-control input-modifier"
						id="loginEmail"
						aria-describedby="emailHelp"
						value={user.email}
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
						aria-label="Recipient’s username"
						aria-describedby="button-addon2"
						value={user.password}
						onChange={handleChange}
					/>

					<button
						className="btn btn-outline-secondary"
						type="button"
						onClick={clickPassword}
						name="password"
						id="passwordButton">{
							!visiblePassword ? (
								<i className="fa-solid fa-eye text-light"></i>
							) : (
								<i className="fa-solid fa-eye-slash text-light"></i>
							)}
					</button>
				</div>
				<div className="forgot-password" >
					<a href="https://www.youtube.com/watch?v=kIte0CuJZ5E" target="_blank">¿Forgot your password?🧐</a>
				</div>
				<div className="container-buttons">
					<button className="button-50 ml-auto" type="submit">Login</button>
					<Link to="/Register">
						<button type="button" className="button-50 ml-auto">Register</button>
					</Link>
				</div>

			</form>
		</div>
	);
}; 