import { Building2, CircleUser, CreditCard, Home, X, BookUser, LifeBuoy, Laugh, Megaphone, TextAlignStart } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom';
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  TransitionChild
} from '@headlessui/react';
import { useState } from 'react';

const tabs = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'About Us', href: '/about', icon: Building2 },
  { name: 'Plans', href: '/plans', icon: CreditCard },
  { name: 'Sign In', href: '/sign-in', icon: CircleUser },
];

const tabsMore = [
  { name: 'Updates', href: '/updates', icon: Megaphone },
  { name: 'Contact', href: '/contact', icon: BookUser },
  { name: 'Support', href: '/support', icon: LifeBuoy },
  { name: 'Happy customers', href: '/happy-customers', icon: Laugh },
];

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

export default function Navigation() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      {/* Sidebar para móviles */}
      <Dialog open={sidebarOpen} onClose={setSidebarOpen} className="relative z-50 xl:hidden">
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-gray-900/80 transition-opacity duration-300 ease-linear data-[closed]:opacity-0"
        />
        <div className="fixed inset-0 flex">
          <DialogPanel
            transition
            className="relative mr-16 flex w-full max-w-xs flex-1 transform transition duration-300 ease-in-out data-[closed]:-translate-x-full"
          >
            <TransitionChild>
              <div className="absolute left-full top-0 flex w-16 justify-center pt-5 duration-300 ease-in-out data-[closed]:opacity-0">
                <button type="button" onClick={() => setSidebarOpen(false)} className="-m-2.5 p-2.5">
                  <span className="sr-only">Close sidebar</span>
                  <X aria-hidden="true" className="size-6 text-white" />
                </button>
              </div>
            </TransitionChild>
            <div className="relative flex grow flex-col gap-y-5 overflow-y-auto bg-fuchsia-950 px-6 ring ring-white/10 before:pointer-events-none before:absolute before:inset-0 before:bg-black/10">
              <div className="relative flex h-16 shrink-0 items-center">
                <img
                  alt="Finance Tracker"
                  src="/forgui.svg"
                  className="h-8 w-auto"
                />
              </div>
              <nav className="relative flex flex-1 flex-col">
                <ul role="list" className="flex flex-1 flex-col gap-y-7">
                  <li>
                    <ul role="list" className="-mx-2 space-y-1">
                      {tabs.map((item) => (
                        <li key={item.name}>
                          <Link
                            to={item.href}
                            className={classNames(
                              location.pathname === item.href
                                ? 'bg-white/5 text-white'
                                : 'text-gray-400 hover:bg-white/5 hover:text-white',
                              'group flex gap-x-3 rounded-md p-2 text-sm/6 font-semibold',
                            )}
                          >
                            <item.icon
                              aria-hidden="true"
                              className={classNames(
                                location.pathname === item.href ? 'text-white' : 'text-gray-400 group-hover:text-white',
                                'size-6 shrink-0',
                              )}
                            />
                            {item.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                  <li>
                    <div className="text-xs/6 font-semibold text-gray-400">More about us</div>
                    <ul role="list" className="-mx-2 space-y-1">
                      {tabsMore.map((item) => (
                        <li key={item.name}>
                          <Link
                            to={item.href}
                            className={classNames(
                              location.pathname === item.href
                                ? 'bg-white/5 text-white'
                                : 'text-gray-400 hover:bg-white/5 hover:text-white',
                              'group flex gap-x-3 rounded-md p-2 text-sm/6 font-semibold',
                            )}
                          >
                            <item.icon
                              aria-hidden="true"
                              className={classNames(
                                location.pathname === item.href ? 'text-white' : 'text-gray-400 group-hover:text-white',
                                'size-6 shrink-0',
                              )}
                            />
                            {item.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                  <li className="-mx-6 mt-auto">
                    <a
                      href="#"
                      className="flex items-center gap-x-4 px-6 py-3 text-sm/6 font-semibold text-white hover:bg-white/5"
                    >
                      <img
                        alt=""
                        src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                        className="size-8 rounded-full bg-gray-800 outline outline-1 -outline-offset-1 outline-white/10"
                      />
                      <span className="sr-only">Your profile</span>
                      <span aria-hidden="true">Tom Cook</span>
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          </DialogPanel>
        </div>
      </Dialog>
      
      {/* Fondo borroso de degradado para toda la página */}
      {/* <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-40 z-0 transform-gpu overflow-hidden blur-3xl sm:-top-80"
      >
        <div
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
          className="relative left-1/2 -z-10 aspect-[1155/678] w-[36.125rem] max-w-none -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%-40rem)] sm:w-[72.1875rem]"
        />
      </div> */}

      <div className="md:hidden lg:hidden sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-6 border-b border-white/5 bg-gray-900 px-4 sm:px-6 lg:px-8">
        <button type="button" onClick={() => setSidebarOpen(true)} className="-m-2.5 p-2.5 text-white xl:hidden">
          <span className="sr-only">Open sidebar</span>
          <TextAlignStart aria-hidden="true" className="size-5" />
        </button>
        <div className="hidden md:hidden lg:hidden flex-1 gap-x-4 self-stretch lg:gap-x-6">
          <form action="#" method="GET" className=" grid flex-1 grid-cols-1">
            <input
              name="search"
              placeholder="Search"
              aria-label="Search"
              className="col-start-1 row-start-1 block size-full bg-transparent pl-8 text-base text-white outline-none placeholder:text-gray-500 sm:text-sm/6"
            />
          </form>
        </div>
      </div>
      
      <main>
        {/* Navegación para escritorio (la que pediste conservar) */}
        <div className="hidden md:block relative z-10">
          <div className="border-b border-white/10">
            <nav aria-label="Tabs" className="flex">
              {tabs.map((tab) => {
                const isCurrent = location.pathname === tab.href;
                return (
                  <Link
                    key={tab.name}
                    to={tab.href}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={classNames(
                      isCurrent
                        ? 'border-fuchsia-400 text-fuchsia-400'
                        : 'border-transparent text-gray-400 hover:border-white/20 hover:text-gray-300',
                      'group inline-flex w-1/4 items-center justify-center border-b-2 px-1 py-4 text-center text-sm font-medium',
                    )}
                  >
                    <tab.icon
                      className={classNames(
                        isCurrent ? 'text-fuchsia-400' : 'text-gray-400 group-hover:text-gray-300',
                        '-ml-0.5 mr-2 size-5',
                      )}
                      aria-hidden="true"
                    />
                    <span>{tab.name}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </main>
    </>
  );
}

export function NavigationF() {
  return <></>;
}