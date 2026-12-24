export const instant = false; // suspense (later)

export default async function Page({
    params
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    return (
        <div>
            [id] wala page: {id}
        </div>
    );
}
// http://localhost:3005/example/docs/123 (123 -> id) single segment
// napage:params

