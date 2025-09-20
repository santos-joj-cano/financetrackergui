import { ChevronRight, Github } from 'lucide-react';
import { Light as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomOneDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';

export default function Home() {
    const javaCode = `package com.example.financetracker.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/finances")
public class FinanceController {

    @GetMapping("/hello")
    public String sayHello() {
        return "Hello from Finance Tracker API!";
    }
}`;

    return (
        <div className="bg-fuchsia-950">
            <div className="relative isolate overflow-hidden bg-gradient-to-b from-fuchsia-950/10">
                <div className="mx-auto max-w-7xl pb-24 pt-10 sm:pb-32 lg:grid lg:grid-cols-2 lg:gap-x-8 lg:px-8 lg:py-40">
                    <div className="px-6 lg:px-0 lg:pt-4">
                        <div className="mx-auto max-w-2xl">
                            <div className="max-w-lg">
                                <img
                                    alt="Finance Tracker"
                                    src="/forgui.svg"
                                    className="h-11"
                                />
                                <div className="mt-24 sm:mt-32 lg:mt-16">
                                    <a href="/updates" className="inline-flex space-x-6">
                                        <span className="rounded-full bg-fuchsia-500/10 px-3 py-1 text-sm/6 font-semibold text-fuchsia-400 ring-1 ring-inset ring-fuchsia-500/25">
                                            What's new
                                        </span>
                                        <span className="inline-flex items-center space-x-2 text-sm/6 font-medium text-gray-200">
                                            <span>Just make v1.0</span>
                                            <ChevronRight aria-hidden="true" className="size-5 text-gray-200" />
                                        </span>
                                    </a>
                                </div>
                                <h1 className="mt-10 text-pretty text-5xl font-semibold tracking-tight text-white sm:text-7xl">
                                    Finance Tracker
                                </h1>
                                <p className="mt-8 text-pretty italic text-lg font-medium text-gray-200 sm:text-xl/8">
                                    Make to easy, make fast.
                                </p>
                                <div className="mt-10 flex items-center gap-x-6">
                                    <a
                                        href="/sign-up"
                                        className="rounded-md bg-fuchsia-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-fuchsia-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fuchsia-500"
                                    >
                                        Sign up now
                                    </a>
                                    <a href="https://github.com/santos-joj-cano/financetrackergui.git" className="inline-flex items-center text-sm/7 font-semibold text-white hover:text-white/90">
                                        View on GitHub{' '}
                                        <span aria-hidden="true">
                                            <Github className='ml-2' />
                                        </span>{' '}
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Código */}
                    <div className="mt-20 sm:mt-24 md:mx-auto md:max-w-2xl lg:mx-0 lg:mt-0 lg:w-screen">
                        <div
                            aria-hidden="true"
                            className="absolute inset-y-0 right-1/2 -z-10 -mr-10 w-[200%] skew-x-[-30deg] bg-gray-800/30 shadow-xl shadow-fuchsia-400/10 ring-1 ring-white/5 md:-mr-20 lg:-mr-36"
                        />
                        <div className="shadow-lg md:rounded-3xl">
                            <div className="bg-fuchsia-500 [clip-path:inset(0)] md:[clip-path:inset(0_round_theme(borderRadius.3xl))]">
                                <div
                                    aria-hidden="true"
                                    className="absolute -inset-y-px left-1/2 -z-10 ml-10 w-[200%] skew-x-[-30deg] bg-fuchsia-100 opacity-20 ring-1 ring-inset ring-white md:ml-20 lg:ml-36"
                                />
                                <div className="relative px-6 pt-8 sm:pt-16 md:pl-16 md:pr-0">
                                    <div className="mx-auto max-w-2xl md:mx-0 md:max-w-none">
                                        <div className="w-screen overflow-hidden rounded-tl-xl bg-gray-900">
                                            <div className="flex bg-gray-800/40 ring-1 ring-white/5">
                                                <div className="-mb-px flex text-sm/6 font-medium text-gray-400">
                                                    <div className="border-b border-r border-b-white/20 border-r-white/10 bg-white/5 px-4 py-2 text-white">
                                                        FinanceController.java
                                                    </div>
                                                    <div className="border-r border-gray-600/10 px-4 py-2">FinancetrackerApplication.java</div>
                                                </div>
                                            </div>
                                            <div className="px-6 pb-14 pt-6">
                                                <SyntaxHighlighter
                                                    language="java"
                                                    style={atomOneDark}
                                                    customStyle={{ backgroundColor: '#111827' }}
                                                >
                                                    {javaCode}
                                                </SyntaxHighlighter>
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        aria-hidden="true"
                                        className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10 md:rounded-3xl"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Este es el div que crea el efecto de sombra en la parte inferior */}
                <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-gray-900 sm:h-32" />
            </div>
        </div>
    )
}


