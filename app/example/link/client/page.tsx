// by default page is server side to make client
"use client";
// hooks, user interaction, state management, browser interaction
import { useRouter } from "next/navigation"; // hooks

export default function Page() {
    console.log("client page");
    const router = useRouter();
    const handleClick = () => {
        router.push("/example/image");
    }
    return (
        <div>
            <button onClick={handleClick} className="border p-2">Go To image</button>
        </div>
    );
}