import Link from "next/link";
import Image from "next/image";

export default function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="group flex items-center">
      {dark ? (
        <Image
          src="/logo-white.png"
          alt="Arovéa Media Works"
          width={1431}
          height={446}
          priority
          className="h-9 w-auto sm:h-10"
        />
      ) : (
        <Image
          src="/logo.png"
          alt="Arovéa Media Works"
          width={3449}
          height={1260}
          priority
          className="h-9 w-auto sm:h-10"
        />
      )}
    </Link>
  );
}
