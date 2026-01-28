import { useState } from 'react';
import { Copy, Mail, Instagram, Facebook, Twitter, Clock } from 'lucide-react';

function App() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setTimeout(() => {
      setSubmitted(true);
      setEmail('');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-100/30 text-gray-900 font-serif">
      {/* Background Pattern */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(244,228,188,0.3)_0%,transparent_50%),radial-gradient(circle_at_80%_20%,rgba(212,175,55,0.3)_0%,transparent_50%)]"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 py-12 md:py-16 max-w-4xl">
        {/* Logo & Header - Fixed top spacing */}
        <header className="text-center mb-12 md:mb-16">
          <div className="inline-block p-4 bg-gradient-to-r from-amber-400/90 via-yellow-300/90 to-amber-600/90 backdrop-blur-sm rounded-2xl shadow-2xl mb-6 transform hover:scale-105 transition-all duration-500 border border-amber-200/50">
            <h1 className="text-5xl md:text-7xl font-black bg-gradient-to-r from-amber-800 via-amber-600 to-orange-700 bg-clip-text text-transparent drop-shadow-2xl tracking-tight">
              ROYAL CHAI
            </h1>
          </div>
          <div className="space-y-2"> {/* Tightened spacing */}
            <p className="text-2xl md:text-3xl font-light italic text-amber-800/90 mb-1 leading-tight">
              Brew the Royal Tradition
            </p>
            <p className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed text-gray-700 px-4">
              Premium instant chai tea premix inspired by royal Indian households. Authentic spices, rich aroma, and effortless luxury in every cup.
            </p>
          </div>
        </header>

        {/* Launching Soon - Reduced margin */}
        <section className="text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-3 px-8 py-4 bg-white/80 backdrop-blur-md rounded-3xl border-2 border-amber-200 shadow-xl mb-8">
            <Clock className="w-8 h-8 text-amber-700 animate-spin" style={{animationDuration: '3s'}} />
            <span className="text-2xl md:text-3xl font-bold text-amber-800">Launching Soon</span>
          </div>
          <div className="text-6xl md:text-8xl font-black text-transparent bg-gradient-to-r from-amber-800 to-orange-700 bg-clip-text drop-shadow-2xl tracking-tight">
            2026
          </div>
        </section>

        {/* Email Signup - Fixed bottom spacing */}
        <section className="max-w-md mx-auto mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6 bg-gradient-to-r from-orange-700 via-amber-800 to-amber-900 bg-clip-text text-transparent tracking-tight">
            Be the First to Know
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="w-full pl-12 pr-4 py-5 rounded-2xl bg-white/80 backdrop-blur-md border-2 border-amber-200 focus:border-amber-600 focus:outline-none focus:ring-4 focus:ring-amber-200/50 shadow-xl text-lg transition-all duration-300"
              />
            </div>
            <button
              type="submit"
              disabled={submitted}
              className="w-full py-5 px-8 bg-gradient-to-r from-amber-600 via-amber-500 to-orange-600 text-white font-bold text-lg rounded-2xl shadow-2xl hover:shadow-3xl hover:scale-[1.02] transform transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 uppercase tracking-wider"
            >
              {submitted ? (
                <>
                  <Copy className="w-5 h-5" />
                  Signed Up!
                </>
              ) : (
                <>
                  <Mail className="w-5 h-5" />
                  Notify Me
                </>
              )}
            </button>
          </form>
          {submitted && (
            <p className="text-center text-emerald-700 font-medium mt-4 animate-pulse text-sm">
              Thank you! You'll hear from us soon.
            </p>
          )}
        </section>

        {/* Social Icons - Moved up, tight spacing */}
        <footer className="text-center pt-8 pb-12 md:pb-16">
          <div className="flex justify-center gap-6 mb-6">
            <a href="#" className="group p-3 rounded-2xl bg-white/50 backdrop-blur-sm border border-amber-100 hover:border-amber-300 transition-all duration-300 hover:scale-110 shadow-lg">
              <Instagram className="w-8 h-8 text-amber-800 group-hover:text-amber-600 transition-colors duration-300" />
            </a>
            <a href="#" className="group p-3 rounded-2xl bg-white/50 backdrop-blur-sm border border-amber-100 hover:border-amber-300 transition-all duration-300 hover:scale-110 shadow-lg">
              <Facebook className="w-8 h-8 text-amber-800 group-hover:text-amber-600 transition-colors duration-300" />
            </a>
            <a href="#" className="group p-3 rounded-2xl bg-white/50 backdrop-blur-sm border border-amber-100 hover:border-amber-300 transition-all duration-300 hover:scale-110 shadow-lg">
              <Twitter className="w-8 h-8 text-amber-800 group-hover:text-amber-600 transition-colors duration-300" />
            </a>
          </div>
          <p className="text-lg text-gray-600 font-light">&copy; 2026 Royal Chai. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
