export const instant = false;

export default async function Page({
    params
}: {
    params: Promise<{ id?: string[] }>;
}) {
    const { id } = await params;
    const full = id?.join('/');
    return (
        <div>
            [[...id]] wala page: {full}
        </div>
    );
}
// http://localhost:3005/example/help/123/456  (id -> ['123', '456'])
// http://localhost:3005/example/help (id -> undefined)