 "use client";

import Image from "next/image";
import { FormEvent, useState } from "react";

export default function Home() {
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [registrationId, setRegistrationId] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true); setNotice(""); setRegistrationId("");
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());
    try {
      const res = await fetch("/api/register", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Registration could not be completed.");
      setRegistrationId(data.registrationId);
      setNotice("Your registration has been submitted successfully.");
      e.currentTarget.reset();
    } catch (err) {
      setNotice(err instanceof Error ? err.message : "Something went wrong.");
    } finally { setBusy(false); }
  }

  return <main>
    <nav className="nav">
      <a className="brand" href="#home">UYANIS<span>°</span></a>
      <div className="navlinks"><a href="#about">About</a><a href="#programme">Programme</a><a href="#register">Register</a></div>
      <a className="nav-cta" href="#register">Join the quiz <span>↗</span></a>
    </nav>

    <section className="hero" id="home">
      <div className="hero-glow" />
      <div className="edition">THE 4TH EDITION <i /> 22 DECEMBER 2026</div>
      <div className="hero-logo"><Image src="/uyanis-logo.png" alt="UYANIS" width={1000} height={1400} priority /></div>
      <p className="eyebrow">MIC DARUL IRSHAD ACADEMY PRESENTS</p>
      <h1>ALL INDIA<br/><em>QUIZ PROGRAMME</em></h1>
      <p className="hero-copy">A meeting of minds. A celebration of knowledge.<br/>One stage. A nation of curious minds.</p>
      <a className="primary-btn" href="#register">Register now <span>↗</span></a>
      <div className="hero-bottom"><span>CHATTANCHAL · KASARAGOD · KERALA</span><span>SCROLL TO EXPLORE ↓</span></div>
    </section>

    <section className="intro section" id="about">
      <p className="eyebrow orange">01 / THE IDEA</p>
      <div className="intro-grid"><h2>Curiosity<br/>has <em>no limits.</em></h2><div><p className="lead">UYANIS returns for its fourth edition — bringing together bright minds from across India for a celebration of knowledge, curiosity and intellectual excellence.</p><p className="muted">Organised by MIC Darul Irshad Academy, Chattanchal, Kasaragod. Be part of a platform where every question opens a new possibility.</p></div></div>
    </section>

    <section className="details section" id="programme">
      <p className="eyebrow orange">02 / THE GATHERING</p><h2>One day. <em>Infinite knowledge.</em></h2>
      <div className="detail-grid">
        <article><span>DATE</span><strong>22 <small>DEC</small></strong><p>Tuesday · 2026</p></article>
        <article><span>EDITION</span><strong>04<small>TH</small></strong><p>Fourth edition of UYANIS</p></article>
        <article><span>VENUE</span><strong className="venue">MIC DARUL<br/>IRSHAD</strong><p>Chattanchal, Kasaragod, Kerala</p></article>
      </div>
    </section>

    <section className="register section" id="register">
      <div className="register-head"><p className="eyebrow orange">03 / TAKE YOUR PLACE</p><h2>Your next chapter<br/>starts <em>with a question.</em></h2><p className="muted">Complete the form below to register for UYANIS 2026.</p></div>
      <form className="form" onSubmit={submit}>
        <label>Full name<input name="full_name" placeholder="Enter your full name" required minLength={2}/></label>
        <label>Institution name<input name="institution" placeholder="School / College / Institution" required/></label>
        <div className="form-row"><label>District<input name="district" placeholder="Your district" required/></label><label>State<input name="state" placeholder="Your state" required/></label></div>
        <div className="form-row"><label>Phone number<input name="phone" type="tel" placeholder="10-digit mobile number" required pattern="[0-9+() -]{10,18}"/></label><label>Email address<input name="email" type="email" placeholder="you@example.com" required/></label></div>
        <label>Category / Team<input name="category" placeholder="Enter category or team (if applicable)"/></label>
        <button className="primary-btn submit" disabled={busy}>{busy ? "Submitting…" : "Submit registration"} <span>↗</span></button>
        {notice && <p className="notice" role="status">{notice}{registrationId && <><br/><b>Your registration ID: {registrationId}</b></>}</p>}
        <p className="form-note">By submitting, you confirm that the information provided is accurate.</p>
      </form>
    </section>

    <footer><a className="brand" href="#home">UYANIS<span>°</span></a><p>THE 4TH EDITION · ALL INDIA QUIZ PROGRAMME</p><p>MIC Darul Irshad Academy · Chattanchal, Kasaragod</p><a href="#home" className="top">BACK TO TOP ↑</a><small>© 2026 UYANIS. All rights reserved.</small></footer>
  </main>;
}
