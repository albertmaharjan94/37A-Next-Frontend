export const instant = false;

export default async function Page({
    searchParams
}: {
    searchParams: Promise<{ download?: string, page?: string }>;
}) {
    const { download, page } = await searchParams;
    return (
        <div>
            Downalod: {download}
            Page: {page}
        </div>
    );
}
// napage:param
// http://localhost:3005/example/help/query?download=true 
// http://localhost:3005/example/help/query?download=true&page=1