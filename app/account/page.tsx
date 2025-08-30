import { Metadata } from "next";
import { auth } from "../_libs/auth";

export const metadata: Metadata = {
    title: "Guest Area",
};
export default async function page() {
    const session = await auth()
    const firstName = session?.user?.name?.split(' ').at(0);
    console.log(session);

    return (
        <h1>Welcome {firstName}</h1>
    )
}

