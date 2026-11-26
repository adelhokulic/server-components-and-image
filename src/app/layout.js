import { Inter } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import AuthProvider from "./context/authContext";
import AuthGuard from "@/components/AuthGuard";
import Header from "@/components/Header";

const inter = Inter({
	variable: "--font-inter",
	subsets: ["latin"],
});

export const metadata = {
	title: "My Shop",
	description:
		"Product shop built with Next.js server components, next/image and Firebase authentication.",
};

export default function RootLayout({ children }) {
	return (
		<html lang="en" className={inter.variable}>
			<body>
				<AuthProvider>
					<AuthGuard>
						<Header />
						{children}
					</AuthGuard>
				</AuthProvider>
			</body>
		</html>
	);
}
