import Link from "next/link";
import Image from "next/image";
import {
  Crosshair,
  Rocket,
  AlertTriangle,
  Share2,
  Mail,
  Contrast,
  Fingerprint,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-[100dvh] bg-background text-on-surface">
      {/* ── Header ── */}
      <header className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-md flex justify-between items-center px-4 md:px-8 h-16 shadow-sm">
        <div className="text-xl font-bold tracking-tight text-primary">
          Co-Rider
        </div>
        <nav className="hidden md:flex gap-6">
          <a
            href="#"
            className="text-primary font-bold"
          >
            Home
          </a>
          <a
            href="#features"
            className="text-on-surface-variant hover:bg-surface-container-high transition-colors px-2 rounded-lg"
          >
            Explore
          </a>
          <a
            href="#cta"
            className="text-on-surface-variant hover:bg-surface-container-high transition-colors px-2 rounded-lg"
          >
            Safety
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm font-semibold text-primary hover:underline"
          >
            Log In
          </Link>
          <Link
            href="/register"
            className="bg-primary text-on-primary text-sm font-semibold px-4 py-2 rounded-xl active:scale-95 transition-transform hidden sm:block"
          >
            Sign Up
          </Link>
        </div>
      </header>

      <main className="pt-16 pb-24 md:pb-0">
        {/* ── Hero Section ── */}
        <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-4 text-center overflow-hidden">
          {/* Background image with gradient overlay */}
          <div className="absolute inset-0 -z-10 bg-surface-bright">
            <div className="absolute inset-0 opacity-20">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA840KgewQKnLgrIPtaLqcskk19U5QYRB6MAOd3xT0M-jwyHBDRqwHHnGwTOE28NlqhgpgegjS_V7GJuWPKQ9E5gy8a-m52Iu389fL0THgClFAbhnLO8AoEsHQO0XjuxvlZu8hwnLhvdAsY_7lPNfHI2cYJWl9GOi8uYDP3e4kiWTtE80I7P2YdCQcBdh1ggqGYOMcsEpTnXtXgTMTbPoWtV5pQcZVGQewJnojPbkcxqdJ3rdwpZlbJLIsM5HrAuL2sd8c9TBjLG5JS"
                alt="Mountain pass road"
              />
            </div>
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(248, 250, 246, 0) 0%, rgba(248, 250, 246, 1) 90%)",
              }}
            />
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {/* Live counter badge */}
            <div className="inline-flex items-center gap-2 bg-secondary-container px-4 py-1.5 rounded-full border border-outline-variant shadow-sm">
              <span className="w-2.5 h-2.5 bg-live rounded-full animate-live-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-on-secondary-container">
                1,248 Riders Live Now
              </span>
            </div>

            <h1 className="text-4xl md:text-[64px] md:leading-tight font-bold text-primary max-w-2xl mx-auto">
              Synchronize Your Ride
            </h1>

            <p className="text-base md:text-2xl text-on-surface-variant max-w-xl mx-auto">
              The premium mobility operating system for coordinated convoys and
              seamless group exploration.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link
                href="/register"
                className="bg-primary text-on-primary h-12 px-8 rounded-xl font-semibold shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2"
              >
                <Rocket size={20} />
                Start a Convoy
              </Link>
              <Link
                href="/dashboard"
                className="bg-surface border-2 border-primary text-primary h-12 px-8 rounded-xl font-semibold hover:bg-surface-container-low transition-colors active:scale-95 flex items-center justify-center"
              >
                Watch Live Map
              </Link>
            </div>
          </div>
        </section>

        {/* ── Bento Grid Showcase ── */}
        <section id="features" className="px-4 py-12 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* ▸ Large: Real-time Tracking */}
            <div className="md:col-span-2 bg-white rounded-3xl p-6 border border-outline-variant shadow-sm relative overflow-hidden h-[480px]">
              <div className="relative z-10 space-y-2">
                <div className="flex items-center gap-2 text-secondary font-semibold">
                  <Crosshair size={18} />
                  <span className="text-xs uppercase tracking-wider font-bold">
                    Operational Precision
                  </span>
                </div>
                <h2 className="text-3xl font-bold text-primary">
                  Real-time Tracking
                </h2>
                <p className="text-on-surface-variant max-w-sm">
                  Sub-meter GPS precision ensures you never lose sight of your
                  fleet, even in dense urban canyons.
                </p>
              </div>
              <div className="absolute inset-0 mt-32 md:mt-0 md:ml-48">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="w-full h-full object-cover rounded-tl-[40px] shadow-2xl"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwT-NlSDejwjbqHL_wCGWrB6170wcOBadWJfHS__G2U8bfTqkwg1aSg4oX3cwfkw_Fgl2pCp_ubjNU7UQSEbRyL4OoQYvq64H_oIZP2Sy6mOyxD6RNTckqdPUgnUNGzg2JZzLecT7qOqT7qGSj72LEBRcATApBZiesdL2wPeyYHf14R44yY6iYPhPvmxB-gKtuEj0ielVvgCJkfUjgSDZhbeCceNvO919apQJG2THUGyi1RZyjPwtNcGlqg5vNPShHJetUfQ5gbwJ8"
                  alt="Real-time map interface"
                />
              </div>
            </div>

            {/* ▸ Group Sync (dark panel) */}
            <div className="bg-primary-container rounded-3xl p-6 text-on-primary-container flex flex-col justify-between shadow-sm border border-primary/20">
              <div className="space-y-2">
                <div className="text-4xl">🔗</div>
                <h2 className="text-2xl font-semibold">Group Sync</h2>
                <p className="opacity-90">
                  Instant rider connectivity with proximity alerts and
                  auto-merging convoy logic.
                </p>
              </div>
              <div className="pt-6 flex -space-x-3">
                {/* Rider avatars */}
                {[
                  "https://lh3.googleusercontent.com/aida-public/AB6AXuC_r9TSpNo3sjlTBh2IOvk6xh24uWwm4-bmLaBfdENrDHJoQs7wfWjsw24zNoh-Dqks-fm7hysGoCsbEX4Rf1O13drMHNDFwJFVWOpDLycC3vy1lmP0rb-RpZZ89DMjAX68zZZSevBScv3VkzUDV7xppWhsvb7rMy4jP_UfqLfrNAhBH4J6RMGlkqKkkRXVj0AeforQvDCK9Fqqq3ARpLy-O_k04BT_D_BjEjgchjY9E0AUsJ584xdx77icYvSRYrcohCgg5fJa4XjZ",
                  "https://lh3.googleusercontent.com/aida-public/AB6AXuBJ_G6Km7Q7v4Y7BXkqLnCUFDu-d2g54I_jlrLXJwdU9xZCrjlrOSi-OwfCvdyWRlsWC_0NQUMXDKJFXle5TSgu4z11mFJcaogI3ff_9vuyBAp07sas2BbBwELPWDput0u8y87bjlSL9mAXgxq9RHHtHHAp4cRS1bojuRfC3LNe8bVmire9_fFv_rdU5cJ09OS51d-5i54OFMsvnlTLqtjHEELH7NHnBNKBsJXU48hsvSdnVymhuVaPH8qlGtWxFF0jeGszKMzRB2jR",
                  "https://lh3.googleusercontent.com/aida-public/AB6AXuBPCqtJ_2uJ429RMjDXFTPa_McA9AVQ4Cp3y2nwZXb5u2q7T6yHJUAxunObVQcG3YOe79pprJ-McRJ_gUtdeTSyOYOVbHryG-I5Vk8NoK7Z4p0fsf0YbvZMl-gkAib-Z9h6DJrma1r61xrlUVkY3x-EsYaCDUMVcuwJBIVxaqeGef_2jSE77Bnl-cHjzcS6snOLdhECEnGTpz8qplOQbNSMOQshIOU2AJBnPCkrE0MYfiTQ8vYBsiTHuU3m1CZ7blF3TqsOWtUE5unt",
                ].map((src, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full border-2 border-primary-container bg-surface flex items-center justify-center overflow-hidden"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      alt="Rider"
                      src={src}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
                <div className="w-10 h-10 rounded-full border-2 border-primary-container bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center font-bold text-xs">
                  +12
                </div>
              </div>
            </div>

            {/* ▸ Safety Alerts */}
            <div className="bg-surface rounded-3xl p-6 border border-outline-variant shadow-sm flex flex-col gap-4">
              <div className="w-12 h-12 rounded-2xl bg-error-container flex items-center justify-center text-error">
                <AlertTriangle size={24} />
              </div>
              <h2 className="text-2xl font-semibold text-primary">
                Safety Alerts
              </h2>
              <p className="text-on-surface-variant">
                Predictive hazard detection and instant emergency broadcast to
                your entire convoy.
              </p>
              <div className="mt-auto bg-error-container/30 border border-error/10 p-2 rounded-xl flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-error animate-pulse" />
                <span className="text-xs font-bold text-error uppercase tracking-wide">
                  Hazard Detected 200m Ahead
                </span>
              </div>
            </div>

            {/* ▸ Map-Centric Design (wide) */}
            <div className="md:col-span-2 bg-surface rounded-3xl border border-outline-variant shadow-sm overflow-hidden flex flex-col md:flex-row">
              <div className="p-6 flex flex-col justify-center md:w-1/2">
                <h2 className="text-2xl font-semibold text-primary">
                  Map-Centric Design
                </h2>
                <p className="text-on-surface-variant mt-2">
                  A lightweight UI layer that stays out of your way until you
                  need it. Optimized for outdoor visibility and one-handed
                  operation.
                </p>
                <div className="mt-6 flex gap-4">
                  <div className="flex flex-col items-center">
                    <Contrast size={24} className="text-primary" />
                    <span className="text-[10px] uppercase font-bold text-outline mt-1">
                      High-Vis
                    </span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Fingerprint size={24} className="text-primary" />
                    <span className="text-[10px] uppercase font-bold text-outline mt-1">
                      Glove-Friendly
                    </span>
                  </div>
                </div>
              </div>
              <div className="md:w-1/2 h-64 md:h-auto bg-surface-container">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuByheh7RXEoGKJf9g1k1K7JsticLE08uzUz8NC0c_MnWGElbvskYN2RakWtzmA8oB0sFYGdH0jujbfqqsbD0mF2sqRlDLX_KtmWyLNeJZ4Lwr9wC_quI3igyL0uJxf10rYpsx2rQ8OaLX6uOFGRnqg7gMc0uqdwGvhLify_OufVR2b4GixORAEIaq836vatyvT0M_BVGx4fIs4mwpURR7BCh-clefbxngPNME1YmLHX03LgcTUqo_g59LlaXJQwkbO-j28cx4zsxo-U"
                  alt="Map interface mockup"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA Section ── */}
        <section id="cta" className="bg-primary py-16 px-4 text-center mt-12">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-on-primary leading-tight">
              Ready to lead the pack?
            </h2>
            <p className="text-on-primary-container opacity-80">
              Join thousands of riders using Co-Rider to synchronize their urban
              explorations and mountain expeditions.
            </p>
            <div className="pt-4">
              <Link
                href="/register"
                className="inline-flex bg-secondary-fixed text-on-secondary-fixed h-14 px-12 rounded-2xl font-bold text-xl shadow-xl hover:scale-105 active:scale-95 transition-all items-center justify-center"
              >
                Download Now
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* ── Desktop Footer ── */}
      <footer className="hidden md:block bg-surface-bright border-t border-outline-variant py-8 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="text-2xl font-bold text-primary">Co-Rider</div>
          <div className="flex gap-6 text-sm text-on-surface-variant">
            <a
              href="#"
              className="hover:text-primary transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="hover:text-primary transition-colors"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="hover:text-primary transition-colors"
            >
              Fleet Solutions
            </a>
          </div>
          <div className="flex gap-3">
            <div className="w-10 h-10 rounded-full bg-surface border border-outline-variant flex items-center justify-center text-primary cursor-pointer hover:bg-surface-container-high transition-colors">
              <Share2 size={18} />
            </div>
            <div className="w-10 h-10 rounded-full bg-surface border border-outline-variant flex items-center justify-center text-primary cursor-pointer hover:bg-surface-container-high transition-colors">
              <Mail size={18} />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
