import { ArrowDown } from 'lucide-react';

function Hero() {
  const scrollToInput = () => {
    document.getElementById('input-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-block mb-6 px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
          AI-Powered Clinical Decision Support
        </div>

        <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6 leading-tight">
          AI Emergency Triage Assistant
        </h1>

        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
          Analyze patient symptoms instantly and get prioritized differential diagnoses with critical next steps for paramedics and emergency responders.
        </p>

        <button
          onClick={scrollToInput}
          className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          Get Started
          <ArrowDown className="w-5 h-5 animate-bounce" />
        </button>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="text-3xl font-bold text-blue-600 mb-2">Instant</div>
            <div className="text-gray-600">Real-time analysis of patient symptoms</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="text-3xl font-bold text-green-600 mb-2">Accurate</div>
            <div className="text-gray-600">Evidence-based differential diagnoses</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="text-3xl font-bold text-red-600 mb-2">Actionable</div>
            <div className="text-gray-600">Clear critical steps for responders</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
