const routes = [
    "/api/auth/login",
    "/api/auth/logout",
    "/api/auth/signup",
    "/api/auth/refresh",
];
export function isPublicRoute(req) {
    return routes.includes(req.url);
}
//# sourceMappingURL=publicRoutes.util.js.map