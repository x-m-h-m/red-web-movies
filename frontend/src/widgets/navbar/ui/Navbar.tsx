import Link from "next/link";

const NAVBAR_LINKS = [
    {id: 1, to: 'Home', href: '/'},
    {id: 2, to: 'About', href: '/about'},
    {id: 3, to: 'Social', href: '/social'},
    {id: 4, to: 'Discuss', href: '/discus'},
]

const Navbar = () => {
    return (
        <div className='w-full h-10 flex items-center justify-start px-10 gap-10'>
            {NAVBAR_LINKS.map((link, id) => (
                <Link
                    href={link.href}
                    key={link.id}
                    className='uppercase hover:scale-115 transition hover:text-gray-400'
                >
                    {link.to}
                </Link>
            ))}
        </div>
    );
};
export default Navbar
