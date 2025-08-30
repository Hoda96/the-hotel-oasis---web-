// import { NextResponse } from "next/server";
import { auth } from "./app/_libs/auth";

// export function middleware(request: Request) {
//   console.log(request);
//   return NextResponse.redirect(new URL("/about", request.url));
// }

export const middleware = auth;

export const config = {
  matcher: ["/account"],
};
