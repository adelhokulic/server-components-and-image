"use client";

import { useState } from "react";
import { auth } from "@/app/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";

const Register = () => {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [errorMessage, setErrorMessage] = useState("");

	const registerUser = async (e) => {
		e.preventDefault();
		if (email.trim() === "" || password.trim() === "") {
			setErrorMessage("Please enter email and password");
			return;
		}
		try {
			await createUserWithEmailAndPassword(auth, email, password);
		} catch (error) {
			switch (error.code) {
				case "auth/email-already-in-use":
					setErrorMessage("This email is already registered.");
					break;
				case "auth/weak-password":
					setErrorMessage("Password must be at least 6 characters.");
					break;
				case "auth/invalid-email":
					setErrorMessage("Please enter a valid email address.");
					break;
				case "auth/network-request-failed":
					setErrorMessage("Network error. Please try again.");
					break;
				case "auth/too-many-requests":
					setErrorMessage("Too many attempts. Try again later.");
					break;
				default:
					setErrorMessage("Something went wrong.");
			}
		}
	};
	return (
		<main className="login-page">
			<h1>Register</h1>

			<form onSubmit={registerUser} className="product-form">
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
					Register
				</button>
				<a href="/user/login">Already have an account? Login</a>
			</form>
		</main>
	);
};

export default Register;
