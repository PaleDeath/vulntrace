/**
 * Home Page
 * 
 * Landing page for VulnTrace application
 * Showcases features and provides call-to-action
 */

import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 min-h-[calc(100vh-theme(spacing.16))]">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <span className="text-8xl">🛡️</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Welcome to <span className="text-blue-600">VulnTrace</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">
            Track, analyze, and remediate vulnerabilities smarter with AI-powered suggestions
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link
              href="/auth/signup"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors shadow-lg"
            >
              Get Started Free
            </Link>
            <Link
              href="/auth/signin"
              className="bg-white hover:bg-gray-50 text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg transition-colors border-2 border-blue-600 shadow-lg"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Why Choose VulnTrace?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">📝</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Easy Tracking
            </h3>
            <p className="text-gray-600">
              Log and manage vulnerabilities with an intuitive interface. Track severity, status, and affected assets effortlessly.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              AI-Powered Remediation
            </h3>
            <p className="text-gray-600">
              Get intelligent remediation suggestions powered by Google's Gemini AI. Fix vulnerabilities faster with expert guidance.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Insightful Dashboard
            </h3>
            <p className="text-gray-600">
              Visualize your security posture with real-time analytics. Prioritize critical vulnerabilities and track progress.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl shadow-2xl p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Strengthen Your Security?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join cybersecurity professionals who trust VulnTrace for vulnerability management
          </p>
          <Link
            href="/auth/signup"
            className="inline-block bg-white hover:bg-gray-100 text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg transition-colors shadow-lg"
          >
            Start Tracking Vulnerabilities
          </Link>
        </div>
      </div>

      {/* Tech Stack */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <p className="text-center text-gray-600 mb-4">Built with modern technologies</p>
        <div className="flex flex-wrap justify-center items-center gap-8 text-gray-500 text-sm">
          <span className="font-semibold">Next.js 15</span>
          <span>•</span>
          <span className="font-semibold">MongoDB</span>
          <span>•</span>
          <span className="font-semibold">NextAuth.js</span>
          <span>•</span>
          <span className="font-semibold">Gemini AI</span>
          <span>•</span>
          <span className="font-semibold">Tailwind CSS</span>
        </div>
      </div>
    </div>
  );
}
