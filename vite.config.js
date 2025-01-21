import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
	plugins: [
		react(),
		federation({
			name: "Support",
			filename: "remoteEntry.js",
			exposes: {
				"./App": "./src/App"
			},
			shared: ["react", "react-dom"]
		})
	],
	build: {
		modulePreload: false,
		target: "esnext",
		minify: false,
		cssCodeSplit: false
	},
	preview: {
		port: 5175,
		strictPort: true,
		cors: true
	}
});
