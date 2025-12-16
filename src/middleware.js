import { NextResponse } from "next/server";

const ADMIN_COOKIE = "admin_token";

export function middleware(req) {
	// 임시로 쿠키 체크 비활성화 (AdminGuard에서 검증)
	return NextResponse.next();
	
	// const { pathname } = req.nextUrl;
	// if (pathname.startsWith("/admin")) {
	// 	const cookie = req.cookies.get(ADMIN_COOKIE)?.value;
	// 	if (!cookie) {
	// 		const url = req.nextUrl.clone();
	// 		url.pathname = "/public/login";
	// 		url.searchParams.set("redirect", pathname);
	// 		return NextResponse.redirect(url);
	// 	}
	// }
	// return NextResponse.next();
}

export const config = {
	matcher: ["/admin/:path*"],
};
