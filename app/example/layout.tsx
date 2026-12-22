export default function Layout({children}: {children: React.ReactNode}) {
    return (
        <section>
            <div className='p-2 border'>Example Header</div>
            {children}
            <div className='p-2 border'>Example Footer</div>
        </section>
    );
}
// nalayout

/**
 * Create 4 new pages
 * app -> (cw) 
 * localhost:3005/classwork/myhomepage/show
 * localhost:3005/classwork/myhomepage/show/profile
 * localhost:3005/classwork/myhomepage/show/profile/settings
 * localhost:3005/classwork/myhomepage
 * 
 * These pages should be grouped under (cw)
 * (cw) -> layout.tsx -> header and footer
 */