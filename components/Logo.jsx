import { useTheme } from '../context/ThemeContext';
import Link from 'next/link';
import Image from 'next/image';

export default function CwxaiLogo() {
    const { theme } = useTheme();

    return (
        <Link href="/" className="flex items-center">
            {theme === "light" ? (
                <Image src="/logo.svg" alt="Logo" width={100} height={40} className="h-10 w-auto" />
            ) : (
                <Image src="/cwxai_dark_mode_logo.svg" alt="Logo" width={100} height={40} className="h-10 w-auto" />
            )}
        </Link>
    );
}
