
import React from 'react';
import { SlidersHorizontal, BarChart, Mic, Clock } from 'lucide-react';
import { Footer } from './Footer';

interface LandingPageProps {
  onShowAuth: () => void;
}

const features = [
  {
    name: 'Real-time Control',
    description: 'Instantly toggle devices from anywhere. Your commands are executed in milliseconds.',
    icon: <SlidersHorizontal className="w-8 h-8 text-cyan-400" />,
  },
  {
    name: 'Live Monitoring',
    description: 'Keep an eye on your home with live sensor data for temperature, humidity, light, and motion.',
    icon: <BarChart className="w-8 h-8 text-cyan-400" />,
  },
  {
    name: 'Voice Commands',
    description: 'Control your devices hands-free using simple and intuitive voice commands.',
    icon: <Mic className="w-8 h-8 text-cyan-400" />,
  },
  {
    name: 'Scheduler & Timers',
    description: 'Automate your home by setting schedules or timers for any connected device.',
    icon: <Clock className="w-8 h-8 text-cyan-400" />,
  },
];

export const LandingPage: React.FC<LandingPageProps> = ({ onShowAuth }) => {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="relative isolate px-6 pt-14 lg:px-8">
        <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
          <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#06b6d4] to-[#3b82f6] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" style={{ clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)' }}></div>
        </div>
        
        <main className="mx-auto max-w-7xl py-24 sm:py-32 lg:py-40">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-500">
              Smart Switchboard Dashboard
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-300 max-w-2xl mx-auto">
              The ultimate solution for seamless control and real-time monitoring of your smart home devices. Effortless, intuitive, and powerful.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <button
                onClick={onShowAuth}
                className="rounded-md bg-cyan-600 px-5 py-3 text-base font-semibold text-white shadow-sm hover:bg-cyan-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600 transition-transform transform hover:scale-105"
              >
                Get Started
              </button>
            </div>
          </div>
        </main>

        <section id="features" className="py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:text-center">
                    <h2 className="text-base font-semibold leading-7 text-cyan-400">Everything Included</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">All the tools you need to manage your smart home</p>
                </div>
                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
                        {features.map((feature) => (
                        <div key={feature.name} className="relative pl-16">
                            <dt className="text-base font-semibold leading-7 text-white">
                            <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-lg bg-gray-800 border border-gray-700">
                                {feature.icon}
                            </div>
                            {feature.name}
                            </dt>
                            <dd className="mt-2 text-base leading-7 text-gray-400">{feature.description}</dd>
                        </div>
                        ))}
                    </dl>
                </div>
            </div>
        </section>
        
        <div className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]" aria-hidden="true">
          <div className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-[#3b82f6] to-[#14b8a6] opacity-30 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]" style={{ clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)' }}></div>
        </div>
      </div>
      <Footer />
    </div>
  );
};
