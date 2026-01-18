'use client';

import { useState } from 'react';

export default function Home() {
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_ID || 'price_swiggit_pro',
        }),
      });

      const { url } = await res.json();
      if (url) {
        window.location.href = url;
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Failed to start checkout. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-green-100">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-4xl">🍀</span>
            <span className="text-2xl font-bold text-emerald-900">Swiggit</span>
          </div>
          <a
            href="https://marketplace.visualstudio.com/items?itemName=purfectlabs.swiggit"
            className="text-emerald-700 hover:text-emerald-900 font-semibold"
          >
            Install Free →
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-block mb-6 px-4 py-2 bg-emerald-200 text-emerald-900 rounded-full text-sm font-semibold">
            VS Code Extension
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-emerald-900 mb-6">
            Never Commit with the<br />
            Wrong Identity Again 🍀
          </h1>
          <p className="text-xl md:text-2xl text-emerald-800 mb-8 leading-relaxed">
            Multi-organization Git manager for freelancers, contractors,<br />
            and developers juggling multiple GitHub accounts
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://marketplace.visualstudio.com/items?itemName=purfectlabs.swiggit"
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all hover:scale-105 shadow-lg"
            >
              Install Free Extension
            </a>
            <a
              href="https://github.com/nivanmorgan/swiggit-vscode"
              className="bg-white hover:bg-emerald-50 text-emerald-900 px-8 py-4 rounded-lg font-bold text-lg transition-all hover:scale-105 border-2 border-emerald-600"
            >
              View on GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl p-8 shadow-xl border-2 border-red-200">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">The Problem</h2>
          <p className="text-lg text-gray-700 mb-4">
            You're a freelancer working with 5 different clients. Each has their own GitHub organization. 
            You accidentally commit to Client A's repo with Client B's email address. 😱
          </p>
          <p className="text-lg text-gray-700">
            Managing multiple Git identities, SSH keys, and configurations manually is error-prone and frustrating.
          </p>
        </div>
      </section>

      {/* Solution Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto bg-emerald-600 text-white rounded-2xl p-8 shadow-xl">
          <h2 className="text-3xl font-bold mb-4">The Solution: Swiggit</h2>
          <p className="text-lg mb-6">
            Each project gets its own Git identity automatically. Configure once, never worry again.
          </p>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <span className="text-2xl">✓</span>
              <div>
                <p className="font-bold">Per-Project Identities</p>
                <p className="text-emerald-100">Unique Git user, email, and SSH key for each project</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">✓</span>
              <div>
                <p className="font-bold">Multi-Organization Support</p>
                <p className="text-emerald-100">Personal, work, client accounts—all managed seamlessly</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">✓</span>
              <div>
                <p className="font-bold">Quick Workflows</p>
                <p className="text-emerald-100">Stage, commit, and push in one command</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">✓</span>
              <div>
                <p className="font-bold">Status Bar Display</p>
                <p className="text-emerald-100">Always see your current identity at a glance</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-emerald-900 mb-4">Simple, Transparent Pricing</h2>
          <p className="text-xl text-emerald-800">Start free, upgrade when you need Pro features</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Free Tier */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-200">
            <div className="mb-8">
              <h3 className="text-3xl font-bold text-gray-900 mb-2">Free</h3>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-black text-gray-900">$0</span>
                <span className="text-gray-600">/forever</span>
              </div>
            </div>
            <div className="space-y-3 mb-8">
              <div className="flex items-start gap-2">
                <span className="text-emerald-600 mt-1">✓</span>
                <p className="text-gray-700">All core Git commands</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-emerald-600 mt-1">✓</span>
                <p className="text-gray-700">Per-project identity management</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-emerald-600 mt-1">✓</span>
                <p className="text-gray-700">Multi-org SSH key support</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-emerald-600 mt-1">✓</span>
                <p className="text-gray-700">Status bar display</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-emerald-600 mt-1">✓</span>
                <p className="text-gray-700">Quick commit & push</p>
              </div>
            </div>
            <a
              href="https://marketplace.visualstudio.com/items?itemName=purfectlabs.swiggit"
              className="block w-full text-center bg-gray-200 hover:bg-gray-300 text-gray-900 px-6 py-4 rounded-lg font-bold transition-all"
            >
              Install Free
            </a>
          </div>

          {/* Pro Tier */}
          <div className="bg-gradient-to-br from-emerald-600 to-green-700 text-white rounded-2xl p-8 shadow-xl border-2 border-emerald-400 relative">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-gray-900 px-6 py-2 rounded-full text-sm font-bold">
              COMING SOON
            </div>
            <div className="mb-8">
              <h3 className="text-3xl font-bold mb-2">Pro</h3>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-black">$7.99</span>
                <span className="text-emerald-100">/month</span>
              </div>
              <p className="text-emerald-100 text-sm mt-2">7-day free trial • Cancel anytime</p>
            </div>
            <div className="space-y-3 mb-8">
              <div className="flex items-start gap-2">
                <span className="text-white mt-1">✓</span>
                <p className="font-bold">Everything in Free, plus:</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-white mt-1">✓</span>
                <p>Quick org switcher UI</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-white mt-1">✓</span>
                <p>GitHub API integration</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-white mt-1">✓</span>
                <p>Create repos from extension</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-white mt-1">✓</span>
                <p>Workflow automation</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-white mt-1">✓</span>
                <p>Custom commit templates</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-white mt-1">✓</span>
                <p>Priority support</p>
              </div>
            </div>
            <button
              onClick={handleCheckout}
              disabled={true}
              className="w-full bg-white text-emerald-600 px-6 py-4 rounded-lg font-bold opacity-50 cursor-not-allowed"
            >
              Coming Soon
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-emerald-900 mb-6">
            Ready to simplify your Git workflow?
          </h2>
          <p className="text-xl text-emerald-800 mb-8">
            Join developers who've reclaimed their time with Swiggit
          </p>
          <a
            href="https://marketplace.visualstudio.com/items?itemName=purfectlabs.swiggit"
            className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white px-12 py-5 rounded-lg font-bold text-xl transition-all hover:scale-105 shadow-xl"
          >
            Get Started Free →
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-12 border-t border-emerald-200">
        <div className="text-center text-emerald-800">
          <p className="mb-4">
            <span className="text-2xl">🍀</span> Made with love by{' '}
            <a href="https://purfectlabs.com" className="font-semibold hover:text-emerald-900">
              Purfect Labs
            </a>
          </p>
          <div className="flex gap-6 justify-center text-sm">
            <a href="https://github.com/nivanmorgan/swiggit-vscode" className="hover:text-emerald-900">
              GitHub
            </a>
            <a href="https://marketplace.visualstudio.com/items?itemName=purfectlabs.swiggit" className="hover:text-emerald-900">
              Marketplace
            </a>
            <a href="mailto:hello@purfectlabs.com" className="hover:text-emerald-900">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
