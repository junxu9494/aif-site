'use client'

import { useState } from 'react';
import { ShieldCheck, Briefcase, LineChart, Users, Lock, Mail, Menu } from 'lucide-react';
import { motion } from 'framer-motion';
import './globals.css';

export default function Page() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [investorOpen, setInvestorOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <a href="#home" className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-2xl bg-gray-900 text-white grid place-content-center font-semibold">AI</div>
              <div className="leading-tight">
                <div className="text-lg font-semibold tracking-tight">Antalya Investment Fund</div>
                <div className="text-[11px] text-gray-500 -mt-0.5">Massachusetts Limited Partnership</div>
              </div>
            </a>
            <nav className="hidden md:flex items-center gap-7 text-sm">
              <a href="#about" className="hover:text-gray-600">About</a>
              <a href="#philosophy" className="hover:text-gray-600">Philosophy</a>
              <a href="#process" className="hover:text-gray-600">Process</a>
              <a href="#team" className="hover:text-gray-600">Team</a>
              <a href="#compliance" className="hover:text-gray-600">Compliance</a>
              <a href="#contact" className="hover:text-gray-600">Contact</a>
              <button onClick={() => setInvestorOpen(true)} className="rounded-full bg-gray-900 text-white px-4 py-2 text-sm hover:bg-black">
                Investor Portal
              </button>
            </nav>
            <button className="md:hidden p-2" onClick={() => setMobileOpen(v => !v)} aria-label="Open Menu">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t bg-white">
            <div className="mx-auto max-w-7xl px-4 py-3 flex flex-col gap-3 text-sm">
              {[
                ["About", "#about"],
                ["Philosophy", "#philosophy"],
                ["Process", "#process"],
                ["Team", "#team"],
                ["Compliance", "#compliance"],
                ["Contact", "#contact"],
              ].map(([label, href]) => (
                <a key={label as string} href={href as string} onClick={() => setMobileOpen(false)} className="py-1">{label}</a>
              ))}
              <button onClick={() => { setInvestorOpen(true); setMobileOpen(false); }} className="mt-2 rounded-full bg-gray-900 text-white px-4 py-2 text-sm hover:bg-black">
                Investor Portal
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-50 to-white" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
            <h1 className="text-3xl md:text-5xl font-semibold tracking-tight leading-tight">
              Patient, fundamental investing in the U.S. public markets.
            </h1>
            <p className="mt-5 text-base md:text-lg text-gray-600">
              We are a private investment partnership focused on long‑term, research‑driven ownership of high‑quality U.S. businesses within a disciplined risk framework.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#about" className="rounded-full border px-4 py-2 text-sm hover:bg-gray-50">Learn more</a>
              <button onClick={() => setInvestorOpen(true)} className="rounded-full bg-gray-900 text-white px-4 py-2 text-sm hover:bg-black">Request access</button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-16 md:py-24 border-t">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Who we are</h2>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Antalya Investment Fund LP ("AIFLP") is a Massachusetts limited partnership founded in 2021. We operate a concentrated, long‑term strategy grounded in fundamental research, with a focus on business quality, management integrity, and reinvestment runway.
            </p>
            <div className="mt-6 grid sm:grid-cols-3 gap-4">
              {[
                { icon: ShieldCheck, title: "Private partnership", desc: "Interests offered privately to qualified parties only." },
                { icon: LineChart, title: "Research‑driven", desc: "Bottom‑up analysis within a macro context." },
                { icon: Users, title: "Aligned", desc: "Significant GP co‑investment alongside LPs." },
              ].map((i, idx) => (
                <div key={idx} className="rounded-2xl border p-4">
                  <i.icon className="h-5 w-5" />
                  <div className="mt-2 font-medium">{i.title}</div>
                  <div className="text-sm text-gray-600">{i.desc}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border p-6 bg-gray-50">
            <h3 className="font-semibold">At a glance</h3>
            <ul className="mt-4 space-y-3 text-sm text-gray-700">
              <li>• Structure: Massachusetts Limited Partnership; General Partner: Antalya Management LLC (TX).</li>
              <li>• Focus: U.S. equities; long‑term, low‑turnover; tax‑aware.</li>
              <li>• Service model: independent fund administrator, CPA for tax, and annual financial reporting.</li>
              <li>• Investor communications: quarterly letters and an annual meeting for partners.</li>
            </ul>
            <p className="mt-4 text-xs text-gray-500">Information on this site is general and for informational purposes only. It is not an offer to sell or a solicitation of an offer to buy any security. Details are available to qualified parties upon request.</p>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section id="philosophy" className="py-16 md:py-24 border-t">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="md:flex md:items-start md:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Investment philosophy</h2>
              <p className="mt-4 text-gray-600 leading-relaxed">
                We believe durable wealth is built by owning a select group of exceptional businesses for long periods. We concentrate our efforts on understanding unit economics, competitive moats, capital allocation, and the people making decisions. We avoid short‑term speculation and seek to compound after‑tax returns over many years.
              </p>
            </div>
            <div className="mt-8 md:mt-0 grid sm:grid-cols-2 gap-4 w-full md:w-auto max-w-xl">
              {[
                {title: "Quality first", desc: "Prioritize resilient cash generators with clear reinvestment pathways."},
                {title: "Valuation discipline", desc: "Act only when price creates a margin of safety."},
                {title: "Concentration", desc: "Meaningful positions in best ideas; patience over activity."},
                {title: "Risk management", desc: "Guardrails for single‑name, sector, and liquidity exposures."},
              ].map((c, i) => (
                <div key={i} className="rounded-2xl border p-5 bg-white">
                  <Briefcase className="h-5 w-5" />
                  <div className="mt-2 font-medium">{c.title}</div>
                  <div className="text-sm text-gray-600">{c.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="py-16 md:py-24 border-t">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Process & risk framework</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {[
              {title: "Idea generation", desc: "Screen for high‑quality businesses; read filings; speak with stakeholders; maintain watchlists."},
              {title: "Deep work", desc: "Model unit economics and scenarios; evaluate management incentives; assess moat durability."},
              {title: "Portfolio construction", desc: "Position sizing tied to quality, valuation, and downside; diversify by economic drivers."},
              {title: "Ongoing review", desc: "Owner’s mindset: update theses as facts change; tax‑aware trading to minimize leakage."},
              {title: "Risk controls", desc: "Guardrails on leverage, concentration, and factor exposures; emphasis on liquidity."},
              {title: "Capital allocation", desc: "Ruthless about opportunity cost—add to strength, trim into exuberance, recycle into better risk‑adjusted returns."},
            ].map((b, i) => (
              <div key={i} className="rounded-2xl border p-6 bg-gray-50">
                <div className="font-medium">{b.title}</div>
                <div className="mt-2 text-sm text-gray-600">{b.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="py-16 md:py-24 border-t">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-10 items-start">
          <div className="md:col-span-1">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Team</h2>
            <p className="mt-4 text-gray-600 text-sm">We are owner‑operators. The General Partner invests substantial personal capital alongside our Limited Partners.</p>
          </div>
          <div className="md:col-span-2 grid sm:grid-cols-2 gap-6">
            <div className="rounded-2xl border p-6">
              <div className="font-medium">Jake Jun Xu</div>
              <div className="text-sm text-gray-500">General Partner & Manager</div>
              <p className="mt-3 text-sm text-gray-700">Technology veteran turned full‑time investor. Leads research and portfolio construction with a long‑term, fundamentals‑first approach.</p>
              <a href="#contact" className="mt-4 inline-block text-sm underline">Get in touch</a>
            </div>
            <div className="rounded-2xl border p-6">
              <div className="font-medium">Service Providers</div>
              <p className="mt-3 text-sm text-gray-700">Independent administrator for NAV and reporting; independent CPA for partnership tax (Form 1065 / K‑1); institutional brokerage and custody.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance */}
      <section id="compliance" className="py-16 md:py-24 border-t bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Compliance notes (public site)</h2>
          <div className="mt-6 grid md:grid-cols-2 gap-6 text-sm text-gray-700">
            <div className="rounded-2xl border bg-white p-6">
              <div className="font-medium">Not an offer</div>
              <p className="mt-2">This website is for informational purposes only. It does not constitute an offer to sell or a solicitation of an offer to buy any security. Any offering is made only through definitive offering documents provided to qualified parties upon request.</p>
            </div>
            <div className="rounded-2xl border bg-white p-6">
              <div className="font-medium">Private, exempt offering</div>
              <p className="mt-2">Interests, if offered, are offered privately in reliance on exemptions from registration. They are not registered under the Securities Act or state securities laws and are subject to transfer restrictions.</p>
            </div>
            <div className="rounded-2xl border bg-white p-6">
              <div className="font-medium">Qualified investors only</div>
              <p className="mt-2">Access to materials is limited to prospective investors who meet applicable suitability standards (e.g., “qualified client” under Advisers Act Rule 205‑3). Self‑attestation is required to request access.</p>
            </div>
            <div className="rounded-2xl border bg-white p-6">
              <div className="font-medium">Confidentiality</div>
              <p className="mt-2">Information shared through the Investor Portal is confidential and should not be redistributed. By requesting access, you agree to keep materials confidential.</p>
            </div>
          </div>
          <p className="mt-6 text-xs text-gray-500">Forward‑looking statements are inherently uncertain and subject to risks beyond our control. Past performance is not indicative of future results. There is a risk of loss, including total loss of capital.</p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 md:py-24 border-t">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Start a conversation</h2>
            <p className="mt-4 text-gray-600">If you are a qualified party and would like to learn more, please reach out.</p>
            <div className="mt-6 text-sm text-gray-700">
              <div>Antalya Investment Fund LP</div>
              <div className="mt-1">General Partner: Antalya Management LLC</div>
              <div className="mt-1">Email: <a className="underline" href="mailto:antalyainvestmentfund@gmail.com">antalyainvestmentfund@gmail.com</a></div>
              <div className="mt-1">Phone: <a className="underline" href="tel:+19783941908">+1 (978) 394‑1908</a></div>
            </div>
          </div>
          <form onSubmit={(e)=>{e.preventDefault(); alert('Thanks — we’ll be in touch after reviewing your info.');}} className="rounded-2xl border p-6 bg-gray-50">
            <div className="grid gap-4">
              <input required className="rounded-xl border px-3 py-2" placeholder="Full name" />
              <input required type="email" className="rounded-xl border px-3 py-2" placeholder="Email" />
              <input className="rounded-xl border px-3 py-2" placeholder="Company (optional)" />
              <textarea className="rounded-xl border px-3 py-2" placeholder="Briefly share your background and interest" rows={4} />
              <label className="flex items-start gap-2 text-xs text-gray-600">
                <input type="checkbox" required className="mt-1" />
                <span>I confirm I meet applicable suitability standards (e.g., a “qualified client” under Advisers Act Rule 205‑3) and request a private conversation.</span>
              </label>
              <button className="rounded-xl bg-gray-900 text-white px-4 py-2 text-sm hover:bg-black inline-flex items-center gap-2">
                <Mail className="h-4 w-4" /> Submit inquiry
              </button>
            </div>
            <p className="mt-3 text-[11px] text-gray-500">Submitting this form does not constitute an offer or a commitment. Please do not include sensitive personal information.</p>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-xs text-gray-500">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            <div>© {new Date().getFullYear()} Antalya Investment Fund LP. All rights reserved.</div>
            <div className="flex flex-wrap gap-4">
              <a href="#compliance" className="underline">Disclosures</a>
              <a href="#" className="underline" onClick={(e)=>{e.preventDefault(); alert('We respect your privacy. No cookies or tracking on this static site.');}}>Privacy</a>
              <a href="#contact" className="underline">Contact</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Investor Portal Modal (public self‑attestation only) */}
      {investorOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 grid place-items-center p-4" role="dialog" aria-modal>
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Lock className="h-5 w-5" />
                <div className="font-medium">Investor Portal Access</div>
              </div>
              <button onClick={()=>setInvestorOpen(false)} className="text-sm">Close</button>
            </div>
            <p className="mt-3 text-sm text-gray-600">Please self‑attest suitability to request access. We will review and send portal credentials or follow‑up questions.</p>
            <form onSubmit={(e)=>{e.preventDefault(); setInvestorOpen(false); alert('Thanks — we’ll review and respond.');}} className="mt-4 grid gap-3">
              <input required className="rounded-xl border px-3 py-2" placeholder="Full name" />
              <input required type="email" className="rounded-xl border px-3 py-2" placeholder="Email" />
              <div className="rounded-xl border p-3">
                <div className="text-sm font-medium">Self‑attestation</div>
                <label className="flex items-start gap-2 mt-2 text-xs text-gray-600">
                  <input type="checkbox" required className="mt-1" />
                  <span>I am a “qualified client” (Advisers Act Rule 205‑3) or otherwise meet applicable suitability standards.</span>
                </label>
                <label className="flex items-start gap-2 mt-2 text-xs text-gray-600">
                  <input type="checkbox" required className="mt-1" />
                  <span>I understand this is not an offer, and that any potential investment would be made only through confidential offering documents provided privately.</span>
                </label>
                <label className="flex items-start gap-2 mt-2 text-xs text-gray-600">
                  <input type="checkbox" required className="mt-1" />
                  <span>I agree to keep any materials provided to me confidential.</span>
                </label>
              </div>
              <button className="rounded-xl bg-gray-900 text-white px-4 py-2 text-sm hover:bg-black">Request access</button>
              <p className="text-[11px] text-gray-500">Do not upload IDs or financial statements here. KYC/AML, questionnaires, and any wiring instructions are provided securely after approval.</p>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
