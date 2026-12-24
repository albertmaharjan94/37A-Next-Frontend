"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function action() {
    revalidatePath("/example/image"); // if new data reload (later)
    redirect("/example/image"); // redirect to image page
}