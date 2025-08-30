"use server";
// import { revalidatePath } from "next/cache";
import {  signIn, signOut } from "./auth";
// import { supabase } from "./supabase";

// export async function updateGuest(formData: FormData) {
//   const session = await auth();
//   if (!session) throw new Error(" You must be logged in 😉");

//   const nationalID = formData.get("nationalID");
//   const nationalityValue = formData.get("nationality");
//   const [nationality, countryFlag] = nationalityValue
//     ? String(nationalityValue).split("%")
//     : ["", ""];

//   if (!/^[a-zA-Z0-9]{6,12}$/.test(String(nationalID)))
//     throw new Error("Please provide a valid profile");

//   const updatedGuestProfile = { nationalID, nationality, countryFlag };

//   const { error } = await supabase
//     .from("guests")
//     .update(updatedGuestProfile)
//     .eq("id", session.user?.id);

//   if (error) throw new Error("Guest could not be updated");

//   revalidatePath('/account/profile')
// }

export async function signInAction() {
  await signIn("google", {
    redirectTo: "/account",
  });
}

export async function signOutAction() {
  await signOut({
    redirectTo: "/",
  });
}
