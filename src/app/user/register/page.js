"use client";

import { useState } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";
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
		<main className="auth-page">
			<div className="auth-card form-card">
				<span className="auth-logo">
					My Shop<span className="brand-dot">.</span>
				</span>
				<h1 className="page-title">Register</h1>
				<p className="auth-subtitle">Create an account to browse the shop.</p>

				<Form onSubmit={registerUser} className="d-flex flex-column gap-3">
					<Form.Group controlId="email">
						<Form.Label>Email</Form.Label>
						<Form.Control
							type="text"
							name="email"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
						/>
					</Form.Group>

					<Form.Group controlId="password">
						<Form.Label>Password</Form.Label>
						<Form.Control
							type="password"
							name="password"
							value={password}
							onChange={(e) => setPassword(e.target.value)}
						/>
					</Form.Group>

					{errorMessage && (
						<Alert variant="danger" className="mb-0">
							{errorMessage}
						</Alert>
					)}

					<Button type="submit" size="lg">
						Register
					</Button>
				</Form>
				<a href="/user/login" className="auth-switch">
					Already have an account? Login
				</a>
			</div>
		</main>
	);
};

export default Register;
