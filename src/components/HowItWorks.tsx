import { ClipboardList, Eye, MessageCircle, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: ClipboardList,
    title: 'List Your Laptop',
    desc: 'Fill in the details, upload photos, and set your price in under 5 minutes.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: Eye,
    title: 'Reach Buyers',
    desc: 'Your listing goes live instantly and is seen by thousands of active buyers.',
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    icon: MessageCircle,
    title: 'Connect & Negotiate',
    desc: 'Interested buyers contact you directly. Chat, negotiate, and agree on a deal.',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: CheckCircle,
    title: 'Close the Deal',
    desc: 'Meet safely, complete the transaction, and mark your listing as sold.',
    color: 'bg-rose-50 text-rose-600',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">How It Works</h2>
          <p className="text-gray-500 max-w-lg mx-auto">
            Selling or buying a laptop has never been this simple. Four easy steps.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div
              key={step.title}
              className="relative bg-white rounded-2xl p-7 shadow-sm border border-gray-100 hover:shadow-md transition-shadow group"
            >
              <span className="absolute top-5 right-5 text-5xl font-black text-gray-50 select-none leading-none group-hover:text-blue-50 transition-colors">
                {i + 1}
              </span>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${step.color}`}>
                <step.icon className="w-6 h-6" />
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
