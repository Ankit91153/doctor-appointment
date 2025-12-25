import Image from "next/image";

const Header = () => {
  return (
    <header className="h-20 w-full flex items-center px-6 border-b ">
      <Image
        src="/logo.png"
        alt="Logo"
        width={140}
        height={40}
        className="object-contain"
        priority
      />
    </header>
  );
};

export default Header;
