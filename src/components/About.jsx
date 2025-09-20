import { CreditCard } from "lucide-react";

export default function About() {
  return (
    <div className="bg-fuchsia-900/20">
      <section className="px-6 py-24 sm:py-32 lg:px-8 min-h-screen flex items-center justify-center">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-base/7 font-semibold text-fuchsia-400">Get the help you need</p>
          <h2 className="mt-2 text-5xl font-semibold tracking-tight text-white sm:text-7xl">About us</h2>
          <p className="mt-8 text-pretty text-lg font-medium text-gray-400 sm:text-xl/8">
            In a world where financial control is key to peace of mind, Finance Tracker is born, your digital ally for managing your personal finances. We are a team passionate about technology and financial stability, and we have created a robust and user-friendly solution to help you take control of your money. Read more...
          </p>
        </div>
      </section>
      <section className="relative lg:pt-32">
        <div className="lg:absolute lg:inset-y-0 lg:left-0 lg:w-1/2">
          <img
            alt=""
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2850&q=80"
            className="h-96 w-full bg-gray-800 object-cover object-left lg:absolute lg:inset-y-0 lg:left-0 lg:h-full lg:w-full"
          />
        </div>
        <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
          <div className="px-6 py-24 sm:py-32 lg:col-start-2 lg:px-8 lg:py-32">
            <div className="mx-auto max-w-2xl lg:mr-0 lg:max-w-lg">
              <h2 className="text-base/8 font-semibold text-fuchsia-400">Our development</h2>
              <p className="mt-2 text-pretty text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Our technology
              </p>
              <p className="mt-6 text-lg/8 text-gray-300">
                Finance Tracker It's built with the latest in software development, combining the power and security of a Spring Boot backend with the fluidity and modernity of a React user interface. This powerful combination allows us to offer you:
              </p>
              <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-10 text-base font-semibold leading-7 sm:grid-cols-2 lg:grid-cols-3">
                <div className="max-w-xl">
                  <h3 className="font-bold text-white">Exceptional performance</h3>
                  <p className="mt-2 text-gray-400 font-normal">
                    A fast and reliable application that responds instantly to your needs.
                  </p>
                </div>
                <div className="max-w-xl">
                  <h3 className="font-bold text-white">Professional-grade security</h3>
                  <p className="mt-2 text-gray-400 font-normal">
                    Your financial data is protected with the enterprise-grade security offered by Spring Boot.
                  </p>
                </div>
                <div className="max-w-xl">
                  <h3 className="font-bold text-white">Intuitive user experience</h3>
                  <p className="mt-2 text-gray-400 font-normal">
                    A clean, easy-to-use interface designed to make tracking your finances a simple task, not a burden.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="bg-gray-900">
        <div className="mx-auto max-w-7xl py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="relative isolate overflow-hidden bg-gray-800 px-6 py-24 text-center after:pointer-events-none after:absolute after:inset-0 after:ring-1 after:ring-inset after:ring-white/10 sm:rounded-3xl sm:px-16 after:sm:rounded-3xl">
            <h2 className="text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              What do we do?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-pretty text-lg/8 text-gray-300">
              At Finance Tracker, we believe the first step toward financial freedom is knowledge. Our mission is to give you the tools to understand your finances, make smarter decisions, and build the financial future you desire. Join our community and start transforming your relationship with money today! 🚀
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="/sign-in"
                className="rounded-md bg-white/10 px-3.5 py-2.5 text-sm font-semibold text-white ring-1 ring-inset ring-white/5 hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {' '}
                Get started{' '}
              </a>
              <a href="/plans" className="flex items-center text-sm/6 font-semibold text-white gap-x-2">
                Plans
                <span aria-hidden="true"><CreditCard /></span>
              </a>
            </div>
            <svg
              viewBox="0 0 1024 1024"
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 -z-10 size-[64rem] -translate-x-1/2 [mask-image:radial-gradient(closest-side,white,transparent)]"
            >
              <circle r={512} cx={512} cy={512} fill="url(#827591b1-ce8c-4110-b064-7cb85a0b1217)" fillOpacity="0.7" />
              <defs>
                <radialGradient id="827591b1-ce8c-4110-b064-7cb85a0b1217">
                  <stop stopColor="#7775D6" />
                  <stop offset={1} stopColor="#E935C1" />
                </radialGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-gray-900 sm:h-32" />
    </div>
  );
}