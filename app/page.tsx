export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-700 to-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Smart Legal Analyzer
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8">
              Review contracts and legal documents with AI-powered analysis
            </p>
            <div className="flex gap-4 justify-center">
              <button className="bg-white text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                Get Started
              </button>
              <button className="bg-white/10 backdrop-blur-sm px-8 py-3 rounded-lg font-semibold hover:bg-white/20 transition">
                Learn More
              </button>
            </div>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-2">Contract Review</h3>
              <p className="text-white/80">Advanced capabilities for modern workflows</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-2">Risk Assessment</h3>
              <p className="text-white/80">Seamless integration with your tools</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-2">Clause Detection</h3>
              <p className="text-white/80">Enterprise-grade reliability and performance</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-2">Compliance Check</h3>
              <p className="text-white/80">Comprehensive support and documentation</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">10K+</div>
              <div className="text-white/80">Active Users</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">99.9%</div>
              <div className="text-white/80">Uptime</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-white/80">Support</div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
