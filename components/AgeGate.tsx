"use client";

import { useState } from "react";
import Logo from "./Logo";

/**
 * 18+ entry check. Hidden before paint for returning visitors by the head script in layout.tsx
 * (html[data-age="ok"]). The answer is remembered in localStorage.
 */
export default function AgeGate() {
  const [under, setUnder] = useState(false);

  function confirm() {
    try {
      localStorage.setItem("sgh-age", "ok");
    } catch {
      /* storage unavailable: gate closes for this visit only */
    }
    document.documentElement.dataset.age = "ok";
  }

  return (
    <div className="age-gate" role="dialog" aria-modal="true" aria-labelledby="age-title" aria-describedby="age-desc">
      <div className="age-card">
        <Logo variant="dark" className="age-logo" />
        {under ? (
          <>
            <h2 id="age-title">Sorry, you cannot enter</h2>
            <p id="age-desc">This website is only for visitors aged 18 and above. Thank you for your understanding.</p>
            <div className="age-actions">
              <a className="btn btn-line" href="https://www.google.com" rel="noopener">
                Leave this site
              </a>
              <button className="age-back" type="button" onClick={() => setUnder(false)}>
                Go back
              </button>
            </div>
          </>
        ) : (
          <>
            <span className="label">Age Verification</span>
            <h2 id="age-title">Are you 18 or older?</h2>
            <p id="age-desc">
              This website contains information about firearms and is intended for adults only. Please confirm your age to
              continue.
            </p>
            <div className="age-actions">
              <button className="btn btn-brass" type="button" onClick={confirm} autoFocus>
                Yes, I am 18 or older
              </button>
              <button className="btn btn-line" type="button" onClick={() => setUnder(true)}>
                No, I am under 18
              </button>
            </div>
          </>
        )}
        <p className="age-fine">
          Firearms and ammunition are sold only in person at our store, to holders of a valid arms licence, as per the Arms
          Act, 1959 and the Arms Rules, 2016.
        </p>
      </div>
    </div>
  );
}
