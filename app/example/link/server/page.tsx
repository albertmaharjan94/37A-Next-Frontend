import { action } from "./action";

export default async function Page() {
    console.log("server action page");
    return (
        <form action={action} className="flex flex-col gap-2">
            <button type="submit" className="border p-2">Go To image</button>
        </form>
    );
}