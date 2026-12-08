import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import "./index.css";
import App from "./App.tsx";
import QueryProvider from "./app/providers/QueryProvider.tsx";
import DevDataSourceBadge from "./components/DevDataSourceBadge.tsx";
import AuthBootstrap from "./features/auth/components/AuthBootstrap.tsx";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <BrowserRouter>
            <QueryProvider>
                <AuthBootstrap />
                <App />
                <DevDataSourceBadge />
            </QueryProvider>
        </BrowserRouter>
    </StrictMode>,
);
