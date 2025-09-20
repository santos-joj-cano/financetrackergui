import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
    return (
        <>
            <main className="relative isolate min-h-screen">
                <img
                    alt="Page not found"
                    src="/notfound.png"
                    className="absolute inset-0 -z-10 size-full object-cover object-top"
                />
                <div className="flex min-h-screen items-center justify-center"> {/* Agrega estas clases */}
                    <div className="mx-auto max-w-7xl px-6 py-32 text-center sm:py-40 lg:px-8">
                        <p className="text-base/8 font-semibold text-white">404</p>
                        <h1 className="mt-4 text-balance text-5xl font-semibold tracking-tight text-white sm:text-7xl">
                            Page not found
                        </h1>
                        <p className="mt-6 text-pretty text-lg font-medium text-white/88 sm:text-xl/8">
                            Sorry, we couldn’t find the page you’re looking for.
                        </p>
                        <div className="mt-10 flex justify-center">
                            <a href="/" className="inline-flex items-center text-sm/7 font-semibold text-white hover:text-white/90">
                                <span aria-hidden="true">
                                    <ArrowLeft className='mr-2' />
                                </span>{' '}
                                Back to home
                            </a>
                        </div>
                    </div>
                </div>
            </main>
        </>
    )
}

export function NotFoundF() {
    return (
        <main className="relative isolate min-h-screen">
            <img
                alt="Feature not found"
                src="/notfoundf.png"
                className="absolute inset-0 -z-10 size-full object-cover object-top"
            />
            <div className="flex min-h-screen items-center justify-center"> {/* Agrega estas clases */}
                <div className="mx-auto max-w-7xl px-6 py-32 text-center sm:py-40 lg:px-8">
                    <p className="text-base/8 font-semibold text-white">404</p>
                    <h1 className="mt-4 text-balance text-5xl font-semibold tracking-tight text-white sm:text-7xl">
                        Feature not found
                    </h1>
                    <p className="mt-6 text-pretty text-lg font-medium text-white/88 sm:text-xl/8">
                        Sorry, we couldn’t find the feature you’re looking for.
                    </p>
                    <div className="mt-10 flex justify-center">
                        <a href="/free/dashboard" className="inline-flex items-center text-sm/7 font-semibold text-white hover:text-white/90">
                            <span aria-hidden="true">
                                <ArrowLeft className='mr-2' />
                            </span>{' '}
                            Back to dashboard
                        </a>
                    </div>
                </div>
            </div>
        </main>
    )
}