import React, { useState } from "react";
import {
  blessings,
  prayer,
  personalLetter,
  littleTruths,
} from "./blessings-content";
import "./public-wish.css";

function Star({ className = "", ...props }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M32 0c2.7 23.7 8.3 29.3 32 32-23.7 2.7-29.3 8.3-32 32C29.3 40.3 23.7 34.7 0 32 23.7 29.3 29.3 23.7 32 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

function Arrow({ direction = "up-right" }) {
  const paths = {
    "up-right": "M6 18 18 6M6 6h12v12",
    "down-right": "m6 6 12 12M6 18h12V6",
    down: "M12 4v16m-6-6 6 6 6-6",
    up: "M12 20V4m-6 6 6-6 6 6",
    cycle: "M20 8a8 8 0 1 0 0 8M20 3v5h-5",
  };
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[direction]} />
    </svg>
  );
}

const positions = [
  [50, 11],
  [80, 26],
  [86, 62],
  [67, 88],
  [30, 88],
  [12, 62],
  [18, 26],
];

export default function PublicWish() {
  const [selected, setSelected] = useState(0);
  const [truth, setTruth] = useState(0);
  const [shareStatus, setShareStatus] = useState("");
  const blessing = blessings[selected];

  async function shareWish() {
    setShareStatus("");
    const url = window.location.origin + "/";
    if (navigator.share) {
      try {
        await navigator.share({
          title: "All the luck. All the love. For Anushka.",
          text: "Every good wish for Anushka’s exam on 29 November. With love, from Puneet.",
          url,
        });
        return;
      } catch (error) {
        if (error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setShareStatus("Link copied. All this love is ready to share.");
    } catch {
      setShareStatus(
        "You can share this page by copying its address from your browser.",
      );
    }
  }

  return (
    <>
      <a className="skip-link" href="#wishes">
        Skip to the wishes
      </a>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="For Anushka, home">
          a<span>✦</span>
        </a>
        <span className="header-note">
          a little universe,
          <br />
          all for you.
        </span>
        <a href="#letter" className="header-letter">
          A note from Puneet{" "}
          <span aria-hidden="true">
            <Arrow />
          </span>
        </a>
      </header>

      <main>
        <section className="hero" id="home" aria-labelledby="hero-title">
          <img
            className="hero-cosmos"
            src="/art/midnight-orbit.svg"
            alt=""
            fetchPriority="high"
          />
          <div className="hero-vignette" />
          <div className="hero-content">
            <p className="eyebrow hero-eyebrow">
              <Star /> FOR MY GIRL, ANUSHKA <Star />
            </p>
            <h1 id="hero-title">
              All the luck.
              <br />
              All the love.
              <br />
              <em>All for you.</em>
            </h1>
            <p className="hero-dedication">
              <span className="hero-name">Anushka,</span> may every good thing
              <br className="mobile-break" /> find its way to you.
            </p>
            <p className="hero-date">
              <span className="date-dot" />{" "}
              <time dateTime="2026-11-29">29 NOVEMBER 2026</time>{" "}
              <span className="date-divider">/</span> YOUR CAT EXAM
            </p>
            <a className="gold-button" href="#wishes">
              A universe of good wishes{" "}
              <span aria-hidden="true">
                <Arrow direction="down-right" />
              </span>
            </a>
          </div>
          <div className="hero-bottom">
            <span>WITH ALL MY HEART, PUNEET</span>
            <a href="#wishes">
              SCROLL TO FEEL THE LOVE{" "}
              <span aria-hidden="true">
                <Arrow direction="down" />
              </span>
            </a>
          </div>
        </section>

        <div
          className="love-ribbon"
          aria-label="Loved before, during and after"
        >
          <Star />
          <p>
            Loved before. Loved during. <em>Loved long after.</em>
          </p>
          <Star />
        </div>

        <section
          className="wishes-section section-wrap"
          id="wishes"
          aria-labelledby="wishes-title"
        >
          <p className="eyebrow section-index">
            01 / SEVEN WISHES, ONE VERY LOVED GIRL
          </p>
          <div className="section-heading-row">
            <h2 id="wishes-title">
              If I could ask the
              <br />
              <em>universe for anything…</em>
            </h2>
            <p>
              These are the things I’d wish for you.
              <br />
              Touch a star. There’s a little love in each one.
            </p>
          </div>
          <div className="wishes-layout">
            <div
              className="constellation"
              role="group"
              aria-label="Choose a blessing"
            >
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="orbit orbit-three" />
              <div className="constellation-core" aria-hidden="true">
                <Star />
                <span>
                  FOR YOU,
                  <br />
                  <em>Anushka.</em>
                </span>
              </div>
              {blessings.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  className="blessing-star"
                  style={{
                    "--x": `${positions[index][0]}%`,
                    "--y": `${positions[index][1]}%`,
                  }}
                  aria-pressed={selected === index}
                  onClick={() => setSelected(index)}
                >
                  <span className="star-point" aria-hidden="true">
                    <Star />
                  </span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
            <div
              className="blessing-reading"
              aria-live="polite"
              aria-atomic="true"
            >
              <span className="blessing-count">
                0{selected + 1} <span>/ 07</span>
              </span>
              <p className="eyebrow">
                A WISH FOR {blessing.label.toUpperCase()}
              </p>
              <h3>{blessing.title}</h3>
              <p className="blessing-text">{blessing.text}</p>
              <div className="blessing-underline">
                <Star />
                <span>WISHED WITH ALL MY HEART</span>
              </div>
            </div>
          </div>
        </section>

        <section className="prayer-section" aria-labelledby="prayer-title">
          <div className="prayer-orbit" aria-hidden="true" />
          <Star className="prayer-star" />
          <div className="section-wrap prayer-inner">
            <p className="eyebrow section-index">
              02 / {prayer.eyebrow.toUpperCase()}
            </p>
            <h2 id="prayer-title">
              May the world be
              <br />
              <em>gentle with you.</em>
            </h2>
            <div className="prayer-paragraphs">
              {prayer.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
            <p className="prayer-signoff">
              Every God. Every prayer. Every good wish.
              <br />
              <span>All the love I have, for you.</span>
            </p>
          </div>
        </section>

        <section
          className="letter-section"
          id="letter"
          aria-labelledby="letter-title"
        >
          <div className="section-wrap letter-layout">
            <div className="letter-intro">
              <p className="eyebrow section-index">
                03 / FROM MY HEART TO YOURS
              </p>
              <h2 id="letter-title">
                Being Anushka
                <br />
                is{" "}
                <em>
                  more than
                  <br />
                  enough.
                </em>
              </h2>
              <div className="letter-seal" aria-hidden="true">
                <Star />
                <span>
                  YOURS, ALWAYS
                  <br />
                  PUNEET
                </span>
              </div>
            </div>
            <article
              className="personal-letter"
              aria-label="A letter from Puneet"
            >
              <p className="salutation">{personalLetter.salutation}</p>
              {personalLetter.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
              <p className="letter-closing">
                {personalLetter.closing.split("\n")[0]}
                <br />
                <span>{personalLetter.closing.split("\n")[1]}</span>
              </p>
            </article>
          </div>
        </section>

        <section
          className="truth-section section-wrap"
          aria-labelledby="truth-title"
        >
          <p className="eyebrow section-index" id="truth-title">
            04 / KEEP A LITTLE LOVE IN YOUR POCKET
          </p>
          <span className="quote-mark" aria-hidden="true">
            “
          </span>
          <div className="truth-reading" aria-live="polite" aria-atomic="true">
            <p>{littleTruths[truth]}</p>
          </div>
          <div
            className="truth-progress"
            aria-label={`Reminder ${truth + 1} of ${littleTruths.length}`}
          >
            {littleTruths.map((_, i) => (
              <span key={i} className={i === truth ? "active" : ""} />
            ))}
          </div>
          <button
            className="text-button"
            onClick={() => setTruth((truth + 1) % littleTruths.length)}
          >
            One more thing I mean{" "}
            <span aria-hidden="true">
              <Arrow direction="cycle" />
            </span>
          </button>
        </section>

        <section className="final-wish" aria-labelledby="final-title">
          <div className="final-halo" aria-hidden="true" />
          <Star className="final-star" />
          <p className="eyebrow">MY FAVOURITE PERSON. MY WHOLE HEART.</p>
          <h2 id="final-title">
            Go gently.
            <br />
            Go bravely.
            <br />
            <em>Go as you.</em>
          </h2>
          <p className="final-message">
            All the best for 29 November, my love.
            <br />
            No result changes how loved you are.
          </p>
          <button className="gold-button share-button" onClick={shareWish}>
            Share this little universe{" "}
            <span aria-hidden="true">
              <Arrow />
            </span>
          </button>
          <p className="share-status" role="status">
            {shareStatus}
          </p>
        </section>
      </main>

      <footer className="site-footer">
        <p>Made of good wishes & a whole lot of love.</p>
        <p className="puneet-credit">
          Powered by your Puneet <Star />
        </p>
        <a href="#home">
          BACK TO THE STARS{" "}
          <span aria-hidden="true">
            <Arrow direction="up" />
          </span>
        </a>
      </footer>
    </>
  );
}
