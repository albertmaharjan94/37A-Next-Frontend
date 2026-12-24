import Link from "next/link";
export default function Page() {
    return (
        <div>
            <a href="/example/image" className="border p-2">Go To image</a>

            <Link href="/example/help" className="border p-2">Go To help</Link>
        </div>
    );
}