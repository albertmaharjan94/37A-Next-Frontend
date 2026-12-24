export const instant = false;

export default async function Page({
    params
}: {
    params: Promise<{ id: string[] }>;
}) {
    const { id } = await params;
    const full = id.join('/');
    return (
        <div>
            [...id] wala page: {full}
        </div>
    );
}
// http://localhost:3005/example/docs/123/456 (123, 456 -> id) multiple segments
// 123 -> id[0], 456 -> id[1]
// napage:params