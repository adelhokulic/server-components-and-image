"use client";
import { useState } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";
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
		<main className="auth-page">
			<div className="auth-card form-card">
				<span className="auth-logo">
					My Shop<span className="brand-dot">.</span>
				</span>
				<h1 className="page-title">Login</h1>
				<p className="auth-subtitle">
					Welcome back. Sign in to see the products.
				</p>

				<Form onSubmit={loginUser} className="d-flex flex-column gap-3">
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
						Login
					</Button>
				</Form>
				<a href="/user/register" className="auth-switch">
					Don't have an account? Register
				</a>
			</div>
		</main>
	);
};

export default Login;
