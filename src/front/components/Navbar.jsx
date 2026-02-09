import { Link, useLocation } from "react-router-dom";


export const Navbar = () => {

	const location = useLocation()


	return (
		<nav className="navbar navbarr pt-4 ps-4">
			<div className="container">
				<Link to="/">
					<p className="navbar-brand mb-0 h1 fs-1"><i className="fa-solid fa-laptop-code text-white"></i></p>
				</Link>
				
			</div >
		</nav >
	);
};