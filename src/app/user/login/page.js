"use client";
import { useState } from "react";
import { auth } from "@/app/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

const Login = () => {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [errorMessage, setErrorMessage] = useState("");

	const loginUser = async (e) => {
		e.preventDefault();
		if (email.trim() === "" || password.trim() === "") {
			setErrorMessage("Please enter email and password");
			return;
		}
		try {
			await signInWithEmailAndPassword(auth, email, password);
			window.location.href = "/";
		} catch (error) {
			switch (error.code) {
				case "auth/invalid-credential":
					setErrorMessage("Wrong email or password.");
					break;
				case "auth/invalid-email":
					setErrorMessage("Please enter a valid email address.");
					break;
				case "auth/user-disabled":
					setErrorMessage("This account has been disabled.");
					break;
				case "auth/too-many-requests":
					setErrorMessage("Too many attempts. Try again later.");
					break;
				case "auth/network-request-failed":
					setErrorMessage("Network error. Please try again.");
					break;
				default:
					setErrorMessage("Something went wrong.");
			}
		}
	};
	return (
		<main className="login-page">
			<h1>Login</h1>

			<form onSubmit={loginUser} className="product-form">
				<label htmlFor="email">Email</label>
				<input
					type="text"
					id="email"
					name="email"
					value={email}
					onChange={(e) => setEmail(e.target.value)}
				/>

				<label htmlFor="password">Password</label>
				<input
					id="password"
					name="password"
					type="password"
					value={password}
					onChange={(e) => setPassword(e.target.value)}
				/>
				{errorMessage && <p className="form-error">{errorMessage}</p>}
				<button type="submit" className="btn">
					Login
				</button>
				<a href="/user/register">Don't have an account? Register</a>
			</form>
		</main>
	);
};

export default Login;
