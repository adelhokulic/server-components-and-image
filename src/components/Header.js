"use client";

import { useAuth } from "@/app/context/authContext";
import { auth } from "@/app/firebase";
import { signOut } from "firebase/auth";

const Header = () => {
	const { user, loggedIn } = useAuth();
	const logout = async () => {
		await signOut(auth);
	};

	return (
		loggedIn && (
			<header className="app-header">
				<a href="/" className="app-title">
					My Shop
				</a>
				<div className="user-info">
					<span>{user.email}</span>
					<button className="logout-btn" type="button" onClick={logout}>
						Logout
					</button>
				</div>
			</header>
		)
	);
};

export default Header;
