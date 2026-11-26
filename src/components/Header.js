"use client";

import { useAuth } from "@/app/context/authContext";
import { auth } from "@/app/firebase";
import { signOut } from "firebase/auth";
import Navbar from "react-bootstrap/Navbar";
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";

const Header = () => {
	const { user, loggedIn } = useAuth();
	const logout = async () => {
		await signOut(auth);
	};

	return (
		loggedIn && (
			<Navbar sticky="top" className="app-navbar py-3">
				<Container className="gap-3">
					<Navbar.Brand href="/">
						My Shop<span className="brand-dot">.</span>
					</Navbar.Brand>
					<div className="user-info d-flex align-items-center gap-2 gap-sm-3">
						<span className="user-avatar" aria-hidden="true">
							{user.email.charAt(0)}
						</span>
						<span className="user-email d-none d-sm-inline">{user.email}</span>
						<Button
							variant="outline-secondary"
							size="sm"
							type="button"
							onClick={logout}
						>
							Logout
						</Button>
					</div>
				</Container>
			</Navbar>
		)
	);
};

export default Header;
