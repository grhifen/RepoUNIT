import { UserGroupIcon } from '@heroicons/react/24/outline';
import { HomeIcon } from '@heroicons/react/24/outline';
import { BellIcon } from '@heroicons/react/24/outline';
import { ChatBubbleLeftIcon } from '@heroicons/react/24/outline';
import { UserIcon } from '@heroicons/react/24/outline';

const links = [
  { name: 'Home', href: '/homepage', icon: HomeIcon },
  { name: 'Perfil', href: '/perfil', icon: UserIcon },
  { name: 'Contatos', href: '/contatos', icon: ChatBubbleLeftIcon },
  { name: 'Avisos', href: '/homepage', icon: BellIcon },
  { name: 'Minha Turma', href: '/perfil-turma', icon: UserGroupIcon },
];

export default function NavLinks() {
  return (
    <>
      {links.map((link) => {
        const LinkIcon = link.icon;
        return (
          <a
            key={link.name}
            href={link.href}
            className="flex h-[48px] grow items-center justify-center gap-2 rounded-md outline-none outline-solid outline-gray-800/25 outline-1 bg-white-100 p-3 text-sm font-bold hover:text-green-600 hover:text-green-600 hover:outline-green-600 text-black-100 md:flex-none md:justify-start md:p-2 md:px-3"
          >
            <LinkIcon className="w-6" />
            <p className="hidden md:block">{link.name}</p>
          </a>
        );
      })}
    </>
  );
}
