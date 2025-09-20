import { useState } from 'react'
import {
    Dialog,
    DialogBackdrop,
    DialogPanel,
    Menu,
    MenuButton,
    MenuItem,
    MenuItems,
    TransitionChild,
} from '@headlessui/react'
// Icons
import { Settings, X, TextAlignStart, Search, BookText, ArrowLeftRight, SquareLibrary, ChartNetwork } from 'lucide-react';
// React router 
import { Link, Outlet, useLocation } from 'react-router-dom';

const navigation = [
    { name: 'Financial summary', href: '/free', icon: BookText },
    { name: 'Transactions', href: '/free/transactions', icon: ArrowLeftRight },
    { name: 'Categories', href: '/free/categories', icon: SquareLibrary },
    { name: 'Reports & Trends', href: '/free/reports-trends', icon: ChartNetwork },
    { name: 'Settings', href: '/free/settings', icon: Settings },
    // { name: 'Usage', href: '/free/usage', icon: ChartArea },
    // { name: 'Settings', href: '/free/settings', icon: Settings },
];

// const teams = [
//     { name: 'Team A', href: '/teams/a', initial: 'A' },
//     { name: 'Team B', href: '/teams/b', initial: 'B' },
//     { name: 'Team C', href: '/teams/c', initial: 'C' },
// ];


const activityItems = [


    {
        user: {
            name: 'Michael Foster',
            imageUrl:
                'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        },
        projectName: 'ios-app',
        commit: '2d89f0c8',
        branch: 'main',
        date: '1h',
        dateTime: '2023-01-23T11:00',
    },
    {
        user: {
            name: 'Lindsay Walton',
            imageUrl:
                'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        },
        projectName: 'mobile-api',
        commit: '249df660',
        branch: 'main',
        date: '3h',
        dateTime: '2023-01-23T09:00',
    },
    {
        user: {
            name: 'Courtney Henry',
            imageUrl:
                'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        },
        projectName: 'ios-app',
        commit: '11464223',
        branch: 'main',
        date: '12h',
        dateTime: '2023-01-23T00:00',
    },
    {
        user: {
            name: 'Courtney Henry',
            imageUrl:
                'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        },
        projectName: 'company-website',
        commit: 'dad28e95',
        branch: 'main',
        date: '2d',
        dateTime: '2023-01-21T13:00',
    },
    {
        user: {
            name: 'Michael Foster',
            imageUrl:
                'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        },
        projectName: 'relay-service',
        commit: '624bc94c',
        branch: 'main',
        date: '5d',
        dateTime: '2023-01-18T12:34',
    },
    {
        user: {
            name: 'Courtney Henry',
            imageUrl:
                'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        },
        projectName: 'api.protocol.chat',
        commit: 'e111f80e',
        branch: 'main',
        date: '1w',
        dateTime: '2023-01-16T15:54',
    },
    {
        user: {
            name: 'Michael Foster',
            imageUrl:
                'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        },
        projectName: 'api.protocol.chat',
        commit: '5e136005',
        branch: 'main',
        date: '1w',
        dateTime: '2023-01-16T11:31',
    },
    {
        user: {
            name: 'Whitney Francis',
            imageUrl:
                'https://images.unsplash.com/photo-1517365830460-955ce3ccd263?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        },
        projectName: 'ios-app',
        commit: '5c1fd07f',
        branch: 'main',
        date: '2w',
        dateTime: '2023-01-09T08:45',
    },
]

function classNames(...classes) {
    return classes.filter(Boolean).join(' ')
}

export default function Dashboard() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const location = useLocation();

    return (
        <>
            <div>
                {/* Sidebar para móvil */}
                <Dialog open={sidebarOpen} onClose={setSidebarOpen} className="relative z-50 xl:hidden">
                    <DialogBackdrop
                        transition
                        className="fixed inset-0 bg-gray-950/90 transition-opacity duration-300 ease-linear data-[closed]:opacity-0"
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

                            <div className="relative flex grow flex-col gap-y-5 overflow-y-auto bg-fuchsia-900/50 px-6 ring ring-white/10 before:pointer-events-none before:absolute before:inset-0 before:bg-black/10">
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
                                                {navigation.map((item) => (
                                                    <li key={item.name}>
                                                        <Link
                                                            to={item.href}
                                                            className={classNames(
                                                                location.pathname === item.href
                                                                    ? 'bg-white/5 text-white'
                                                                    : 'text-fuchsia-400 hover:bg-white/5 hover:text-white',
                                                                'group flex gap-x-3 rounded-md p-2 text-sm/6 font-semibold',
                                                            )}
                                                        >
                                                            <item.icon
                                                                aria-hidden="true"
                                                                className={classNames(
                                                                    location.pathname === item.href
                                                                        ? 'text-white'
                                                                        : 'text-fuchsia-400 group-hover:text-white',
                                                                    'size-6 shrink-0',
                                                                )}
                                                            />
                                                            {item.name}
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        </li>
                                        {/* <li>
                                            <div className="text-xs/6 font-semibold text-fuchsia-400">Your teams</div>
                                            <ul role="list" className="-mx-2 mt-2 space-y-1">
                                                {teams.map((team) => (
                                                    <li key={team.name}>
                                                        <Link
                                                            to={team.href}
                                                            className={classNames(
                                                                location.pathname.startsWith(team.href)
                                                                    ? 'bg-white/5 text-white'
                                                                    : 'text-fuchsia-400 hover:bg-white/5 hover:text-white',
                                                                'group flex gap-x-3 rounded-md p-2 text-sm/6 font-semibold',
                                                            )}
                                                        >
                                                            <span
                                                                className={classNames(
                                                                    location.pathname.startsWith(team.href)
                                                                        ? 'border-white/20 text-white'
                                                                        : 'border-white/10 text-fuchsia-400 group-hover:border-white/20 group-hover:text-white',
                                                                    'flex size-6 shrink-0 items-center justify-center rounded-lg border bg-white/5 text-[0.625rem] font-medium',
                                                                )}
                                                            >
                                                                {team.initial}
                                                            </span>
                                                            <span className="truncate">{team.name}</span>
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        </li> */}
                                        <li className="-mx-6 mt-auto">
                                            <a
                                                href="#"
                                                className="flex items-center gap-x-4 px-6 py-3 text-sm/6 font-semibold text-white hover:bg-white/5"
                                            >
                                                <img
                                                    alt=""
                                                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                                                    className="size-8 rounded-full bg-fuchsia-800 outline outline-1 -outline-offset-1 outline-white/10"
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

                {/* Static sidebar for desktop */}
                <div className="hidden bg-fuchsia-900/50 xl:fixed xl:inset-y-0 xl:z-50 xl:flex xl:w-72 xl:flex-col">
                    <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-black/10 px-6 ring-1 ring-white/5">
                        <div className="flex h-16 shrink-0 items-center">
                            <img
                                alt="Finance Tracker"
                                src="/forgui.svg"
                                className="h-8 w-auto"
                            />
                        </div>
                        <nav className="flex flex-1 flex-col">
                            <ul role="list" className="flex flex-1 flex-col gap-y-7">
                                <li>
                                    <ul role="list" className="-mx-2 space-y-1">
                                        {navigation.map((item) => (
                                            <li key={item.name}>
                                                <Link
                                                    to={item.href}
                                                    className={classNames(
                                                        location.pathname === item.href
                                                            ? 'bg-white/5 text-white'
                                                            : 'text-fuchsia-400 hover:bg-white/5 hover:text-white',
                                                        'group flex gap-x-3 rounded-md p-2 text-sm/6 font-semibold',
                                                    )}
                                                >
                                                    <item.icon
                                                        aria-hidden="true"
                                                        className={classNames(
                                                            location.pathname === item.href
                                                                ? 'text-white'
                                                                : 'text-fuchsia-400 group-hover:text-white',
                                                            'size-6 shrink-0',
                                                        )}
                                                    />
                                                    {item.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </li>
                                {/* <li>
                                    <div className="text-xs/6 font-semibold text-fuchsia-400">Your teams</div>
                                    <ul role="list" className="-mx-2 mt-2 space-y-1">
                                        {teams.map((team) => (
                                            <li key={team.name}>
                                                <Link
                                                    to={team.href}
                                                    className={classNames(
                                                        location.pathname.startsWith(team.href)
                                                            ? 'bg-white/5 text-white'
                                                            : 'text-fuchsia-400 hover:bg-white/5 hover:text-white',
                                                        'group flex gap-x-3 rounded-md p-2 text-sm/6 font-semibold',
                                                    )}
                                                >
                                                    <span
                                                        className={classNames(
                                                            location.pathname.startsWith(team.href)
                                                                ? 'border-white/20 text-white'
                                                                : 'border-white/10 text-fuchsia-400 group-hover:border-white/20 group-hover:text-white',
                                                            'flex size-6 shrink-0 items-center justify-center rounded-lg border bg-white/5 text-[0.625rem] font-medium',
                                                        )}
                                                    >
                                                        {team.initial}
                                                    </span>
                                                    <span className="truncate">{team.name}</span>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </li> */}
                                <li className="-mx-6 mt-auto">
                                    <a
                                        href="#"
                                        className="flex items-center gap-x-4 px-6 py-3 text-sm/6 font-semibold text-white hover:bg-white/5"
                                    >
                                        <img
                                            alt=""
                                            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                                            className="size-8 rounded-full bg-fuchsia-800 outline outline-1 -outline-offset-1 outline-white/10"
                                        />
                                        <span className="sr-only">Your profile</span>
                                        <span aria-hidden="true">Tom Cook</span>
                                    </a>
                                </li>
                            </ul>
                        </nav>
                    </div>
                </div>

                <div className="xl:pl-72">
                    {/* Sticky search header */}
                    <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-6 border-b border-white/5 bg-fuchsia-900/50 px-4 sm:px-6 lg:px-8">
                        <button type="button" onClick={() => setSidebarOpen(true)} className="-m-2.5 p-2.5 text-white xl:hidden">
                            <span className="sr-only">Open sidebar</span>
                            <TextAlignStart aria-hidden="true" className="size-5" />
                        </button>

                        <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
                            <form action="#" method="GET" className="grid flex-1 grid-cols-1">
                                <input
                                    name="search"
                                    placeholder="Search"
                                    aria-label="Search"
                                    className="col-start-1 row-start-1 block size-full bg-transparent pl-8 text-base text-white outline-none placeholder:text-fuchsia-500 sm:text-sm/6"
                                />
                                <Search
                                    aria-hidden="true"
                                    className="pointer-events-none col-start-1 row-start-1 size-5 self-center text-fuchsia-500"
                                />
                            </form>
                        </div>
                    </div>

                    {/* Main */}
                    <main className="lg:pr-96 bg-fuchsia-950/30">
                    <Outlet /> {/* <-- Aquí se renderizarán los componentes hijos */}
                    </main>

                    {/* Activity feed */}
                    <aside className="bg-black/10 lg:fixed lg:bottom-0 lg:right-0 lg:top-16 lg:w-96 lg:overflow-y-auto lg:border-l lg:border-white/5">
                        <header className="flex items-center justify-between border-b border-white/5 px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
                            <h2 className="text-base/7 font-semibold text-white">Activity feed</h2>
                            <a href="#" className="text-sm/6 font-semibold text-indigo-400">
                                View all
                            </a>
                        </header>
                        <ul role="list" className="divide-y divide-white/5">
                            {activityItems.map((item) => (
                                <li key={item.commit} className="px-4 py-4 sm:px-6 lg:px-8">
                                    <div className="flex items-center gap-x-3">
                                        <img
                                            alt=""
                                            src={item.user.imageUrl}
                                            className="size-6 flex-none rounded-full bg-fuchsia-800 outline outline-1 -outline-offset-1 outline-white/10"
                                        />
                                        <h3 className="flex-auto truncate text-sm/6 font-semibold text-white">{item.user.name}</h3>
                                        <time dateTime={item.dateTime} className="flex-none text-xs text-fuchsia-600">
                                            {item.date}
                                        </time>
                                    </div>
                                    <p className="mt-3 truncate text-sm text-fuchsia-500">
                                        Pushed to <span className="text-fuchsia-400">{item.projectName}</span> (
                                        <span className="font-mono text-fuchsia-400">{item.commit}</span> on{' '}
                                        <span className="text-fuchsia-400">{item.branch}</span>)
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </aside>
                </div>
            </div>
        </>
    )
}
