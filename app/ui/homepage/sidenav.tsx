import Link from 'next/link';
import NavLinks from '@/app/ui/homepage/nav-links';
import Image from 'next/image'
import { PowerIcon } from '@heroicons/react/24/outline';

export default function SideNav() {
  return (
    <div className="flex h-full flex-col px-3 py-4 md:px-2 bg-white dark:bg-white">
      <Link
        className="mb-2 flex h-20 items-end justify-start rounded-md bg-green-600 p-4 md:h-40"
        href="/"
      >
      <Image src="/assets/CEPILogo.png" height={259} width={259} alt="Logomarca do Colegio CEPI" className="absolute left-1 bottom-102"/>
      </Link>
      <div className="flex grow flex-row justify-between space-x-2 md:flex-col md:space-x-0 md:space-y-2">
        <NavLinks />
        <div className="hidden h-auto w-full grow rounded-md bg-white-100 md:block"></div>
        <form>
          <button className="flex h-[48px] w-full grow items-center justify-center gap-2 rounded-md bg-gray-50 p-3 outline-solid outline-gray-100/50 outline-inherit outline-1 text-sm font-medium hover:bg-green-100 hover:text-green-600 md:flex-none md:justify-start md:p-2 md:px-3">
            <PowerIcon className="w-6" />
            <div className="hidden md:block font-bold">Sair</div>
          </button>
        </form>
      </div>
    </div>
  );
}
