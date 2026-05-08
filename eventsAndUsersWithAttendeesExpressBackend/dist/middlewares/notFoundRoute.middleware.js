import { StatusCodes } from "http-status-codes";
function notFoundRouteMiddleware(req, res) {
    res.status(StatusCodes.NOT_FOUND).json({ message: `This route : ${req.url} does not exist!` });
}
export default notFoundRouteMiddleware;
//# sourceMappingURL=notFoundRoute.middleware.js.map