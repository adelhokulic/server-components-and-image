const nextConfig = {
  experimental: {
    agentFeedback: true,
  },
  reactCompiler: true,
  images: {
		remotePatterns: [new URL("https://cdn.dummyjson.com/**")],
	},
};

export default nextConfig;
