import {
  convexAuthNextjsMiddleware,
  createRouteMatcher,
  nextjsMiddlewareRedirect,
} from "@convex-dev/auth/nextjs/server";

const isAdminRoute = createRouteMatcher(["/admin(.*)"]);
const isAdminLogin = createRouteMatcher(["/admin/login"]);

export default convexAuthNextjsMiddleware(async (request, { convexAuth }) => {
  // Allow the login page through regardless of auth state.
  if (isAdminLogin(request)) return;

  if (isAdminRoute(request)) {
    const authed = await convexAuth.isAuthenticated();
    if (!authed) return nextjsMiddlewareRedirect(request, "/admin/login");
  }
});

export const config = {
  // Only the admin area and the auth API need the session cookie. Everything
  // else is public and static, so it skips the proxy entirely.
  matcher: ["/admin/:path*", "/api/auth/:path*"],
};
