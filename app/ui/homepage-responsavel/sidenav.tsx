import Link from 'next/link';
import NavLinks from '@/app/ui/homepage-responsavel/nav-links';
import Image from 'next/image'
import { PowerIcon } from '@heroicons/react/24/outline';

export default function SideNav() {
  return (
    <div className="flex h-full flex-col px-3 py-4 md:px-2 bg-white dark:bg-white outline-solid outline-green-600 lg:outline-none">
      <Link
        className="mb-2 flex h-20 items-end justify-start rounded-md bg-green-600 p-4 md:h-40 hidden lg:block"
        href="/homepage"
      >
      <Image src="/assets/CEPILogo.png" height={157} width={177} alt="Logomarca do Colegio CEPI" className="relative bottom-4 left-3 object-scale-down hidden lg:block"/>
      
      <Image src="/assets/CEPILogoMobile.png" height={177} width={83} alt="Logomarca do Colegio CEPI" className="relative bottom-1 lg:hidden"/>
      </Link>
      <div className="flex grow flex-row justify-between space-x-2 md:flex-col md:space-x-0 md:space-y-2">
        <NavLinks />
        <div className="hidden h-auto w-full grow rounded-md bg-white-100 md:block"></div>
        <form>
          <Link href="/">
          <button className="flex h-[48px] w-full grow items-center justify-center gap-2 rounded-md bg-gray-50 p-3 outline-solid outline-gray-800/25 outline-1 text-sm font-bold hover:bg-green-100 hover:text-green-600 md:flex-none md:justify-start md:p-2 md:px-3">
            <PowerIcon className="w-6" />
            <div className="hidden md:block font-bold">Sair</div>
          </button>
          </Link>
        </form>
      </div>
    </div>
  );
}
