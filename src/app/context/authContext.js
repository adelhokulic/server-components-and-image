"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { auth } from "../firebase";

export const AuthContext = createContext({});
export const useAuth = () => {
	return useContext(AuthContext);
};
const AuthProvider = ({ children }) => {
	const [user, setUser] = useState(null);
	const [loggedIn, setLoggedIn] = useState(false);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		return auth.onAuthStateChanged(setupInitialUser);
	}, []);

	const setupInitialUser = async (authUser) => {
		if (authUser) {
			setUser(authUser);
			setLoggedIn(true);
		} else {
			setUser(null);
			setLoggedIn(false);
		}
		setIsLoading(false);
	};

	return (
		<AuthContext.Provider value={{ user, loggedIn, isLoading }}>
			{!isLoading && children}
		</AuthContext.Provider>
	);
};

export default AuthProvider;
