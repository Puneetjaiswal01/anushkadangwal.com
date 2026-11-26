import React, { useEffect, useRef, useState } from "react";
import { letter, reminders, threeLittleThings } from "./exam-content";
import "./exam-wish.css";
function Icon({ name = "heart", size = 20 }) {
  const path = {
    heart:
      "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z",
    arrow: "M5 12h14m-6-6 6 6-6 6",
    close: "m6 6 12 12M6 18 18 6",
    sun: "M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6 1.4 1.4m10 10 1.4 1.4M5.6 18.4 1.4-1.4m10-10 1.4-1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
    leaf: "M20 3C9 2 2 7 5 15c8 5 16-2 15-12ZM4 21l11-12",
    lock: "M7 10V7a5 5 0 0 1 10 0v3M5 10h14v11H5Z",
  }[name];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}
function GoodLuckArt() {
  return (
    <svg
      className="good-luck-art"
      viewBox="0 0 480 480"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="exam-sky"
          x1="240"
          y1="20"
          x2="240"
          y2="420"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#c6addc" />
          <stop offset=".6" stopColor="#e7d3e7" />
          <stop offset="1" stopColor="#f2e3d7" />
        </linearGradient>
        <linearGradient id="exam-paper">
          <stop stopColor="#fffcf3" />
          <stop offset="1" stopColor="#f5ebdf" />
        </linearGradient>
      </defs>
      <path d="M64 403V205a177 177 0 0 1 354 0v198" stroke="#d1bddc" />
      <path d="M82 403V205a159 159 0 0 1 318 0v198Z" fill="url(#exam-sky)" />
      <circle cx="297" cy="117" r="47" fill="#fff9e8" fillOpacity=".14" />
      <circle cx="297" cy="117" r="36" fill="#fff9e8" fillOpacity=".25" />
      <circle cx="297" cy="117" r="25" fill="#fff9e8" />
      <g stroke="#fffaf0" strokeLinecap="round">
        <path d="M151 122v10m-5-5h10m177 91v10m-5-5h10M130 277v8m-4-4h8M218 75v6m-3-3h6" />
        <path d="m361 152 3 5 3-5-3-5Z" fill="#fffaf0" />
      </g>
      <g transform="rotate(-8 237 269)">
        <rect
          x="121"
          y="179"
          width="236"
          height="176"
          rx="7"
          fill="#b59abb"
          fillOpacity=".17"
          transform="translate(8 10)"
        />
        <rect
          x="121"
          y="179"
          width="236"
          height="176"
          rx="7"
          fill="url(#exam-paper)"
          stroke="#e1cfd5"
        />
        <path
          d="m121 183 118 85 118-85M121 352l80-69m156 69-80-69"
          stroke="#d3bacf"
        />
        <rect
          x="150"
          y="151"
          width="178"
          height="127"
          rx="4"
          fill="#fffcf5"
          stroke="#e2d2d9"
        />
        <path d="M167 171h142M167 185h142M167 199h142" stroke="#eee2e9" />
        <text
          x="239"
          y="196"
          textAnchor="middle"
          fontFamily="Caveat,cursive"
          fontSize="24"
          fill="#9e7caa"
        >
          I’m rooting for you.
        </text>
        <text
          x="239"
          y="230"
          textAnchor="middle"
          fontFamily="Cormorant Garamond,Georgia,serif"
          fontSize="29"
          fill="#9d77a7"
        >
          Always.
        </text>
        <path d="m121 183 118 85 118-85v172H121Z" fill="url(#exam-paper)" />
        <path
          d="m121 183 118 85 118-85M121 355l88-69m148 69-88-69"
          stroke="#d5bed0"
        />
        <circle cx="239" cy="273" r="19" fill="#d7b4cd" />
        <path
          d="M239 282c-20-12-11-23-4-17l4 4 4-4c7-6 16 5-4 17Z"
          fill="#fff6ed"
        />
        <text
          x="239"
          y="328"
          textAnchor="middle"
          fontFamily="Arial,sans-serif"
          fontSize="8"
          letterSpacing="2.2"
          fill="#b191a5"
        >
          ALL MY LOVE, FOR YOUR BIG DAY
        </text>
      </g>
      <path
        d="M94 405c-14-54-13-87 4-114m-10 84c-33-8-48-27-46-44 29 4 43 20 46 44Zm0-27c-4-29 8-48 23-53 9 22 1 40-23 53Zm6 49c27-24 47-22 57-12-18 17-34 20-57 12Z"
        fill="#b5c0a2"
        stroke="#a2b08e"
        strokeWidth="1.4"
      />
      <path
        d="M99 292c-20-8-12-24 0-18-1-16 17-18 18-4 14-10 24 7 10 15 16 5 7 22-7 15-3 15-22 12-21-8Z"
        fill="#d6b5c9"
      />
      <circle cx="113" cy="285" r="6" fill="#f1ddb0" />
      <path
        d="M374 406c24-29 39-59 45-87m-27 65c24 1 40-9 44-23-22-5-36 6-44 23Zm18-35c-16-15-16-29-11-38 14 13 19 23 11 38Z"
        fill="#bfc9b0"
        stroke="#a8b897"
        strokeWidth="1.2"
      />
      <path
        d="M418 319c-13-6-8-17 0-13-1-11 12-13 13-3 10-7 17 5 7 10 11 4 5 16-5 11-2 11-16 8-15-5Z"
        fill="#ceb7d8"
      />
      <circle cx="428" cy="314" r="4" fill="#efdbac" />
      <path d="M62 410h360" stroke="#d5c3d8" />
      <text
        x="240"
        y="450"
        textAnchor="middle"
        fontFamily="Caveat,cursive"
        fontSize="23"
        fill="#a281ae"
      >
        You. Exactly as you are.
      </text>
    </svg>
  );
}
export default function ExamWish({ onLock }) {
  const [open, setOpen] = useState(false),
    [reminder, setReminder] = useState(0);
  const dialog = useRef(null),
    trigger = useRef(null),
    bag = useRef([]);
  useEffect(() => {
    if (open) {
      dialog.current.showModal();
      dialog.current.scrollTop = 0;
    } else dialog.current?.close();
  }, [open]);
  function close() {
    setOpen(false);
    trigger.current?.focus();
  }
  function next() {
    if (!bag.current.length)
      bag.current = reminders
        .map((_, i) => i)
        .filter((i) => i !== reminder)
        .sort(() => Math.random() - 0.5);
    setReminder(bag.current.pop());
  }
  return (
    <>
      <main className="exam-page">
        <header className="exam-header">
          <a href="#hello" className="exam-brand">
            <img
              src="/icons/icon-192.png"
              width="37"
              height="37"
              alt="A little smiling A"
            />
            <span>for anushka.</span>
          </a>
          <span className="header-love">
            a little love, for your big day <Icon name="heart" size={14} />
          </span>
        </header>
        <section className="exam-hero" id="hello">
          <div className="hero-message">
            <span className="exam-date">
              <span className="date-spark" aria-hidden="true">
                ✦
              </span>
              FOR YOUR CAT EXAM ·{" "}
              <time dateTime="2026-11-29">29 NOVEMBER 2026</time>
            </span>
            <h1>
              All the best,
              <br />
              <em>my Anushka.</em>
            </h1>
            <p>
              I’m wishing you a clear mind, a comfortable breath, and a day that
              feels a little gentler.
            </p>
            <p className="hero-script">You have so much love beside you.</p>
            <div className="exam-hero-actions">
              <button
                ref={trigger}
                className="exam-primary"
                onClick={() => setOpen(true)}
              >
                A little note before you go <Icon name="arrow" size={17} />
              </button>
              <a href="#same-love" className="exam-text-link">
                One thing that won’t change <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <GoodLuckArt />
        </section>
        <section
          id="same-love"
          className="same-love"
          aria-labelledby="same-love-title"
        >
          <span className="exam-eyebrow">
            BEFORE THIS DAY. AFTER IT. EVERY DAY IN BETWEEN.
          </span>
          <h2 id="same-love-title">
            No result could ever change
            <br />
            <em>how much I love you.</em>
          </h2>
          <p>
            No number. No college name. Nothing you need to bring back to be
            loved.
            <br />
            You are Anushka. A whole, wonderful person. That has always been
            enough.
          </p>
          <Icon name="heart" size={23} />
        </section>
        <section
          className="little-things"
          aria-labelledby="little-things-title"
        >
          <div className="exam-section-title">
            <span className="exam-eyebrow">
              A LITTLE GENTLENESS FOR THE DAY
            </span>
            <h2 id="little-things-title">
              Just a few small things.
              <br />
              <em>Only if they help.</em>
            </h2>
          </div>
          <div className="little-things-grid">
            {threeLittleThings.map((item, i) => (
              <article key={item.title}>
                <span className="little-icon">
                  <Icon name={["sun", "leaf", "heart"][i]} size={27} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="exam-reminder" aria-labelledby="reminder-title">
          <div className="reminder-intro">
            <span className="exam-eyebrow">
              IN CASE YOUR MIND GETS A LITTLE LOUD
            </span>
            <h2 id="reminder-title">
              Keep this
              <br />
              <em>little thought.</em>
            </h2>
            <p>
              You can come back to these words
              <br />
              as many times as you need.
            </p>
          </div>
          <div className="reminder-paper">
            <span className="paper-tape" aria-hidden="true" />
            <span className="exam-quote-mark" aria-hidden="true">
              “
            </span>
            <p className="exam-reminder-text" key={reminder} aria-live="polite">
              {reminders[reminder]}
            </p>
            <span className="reminder-signature">— me, with all my love</span>
            <button onClick={next}>
              One more little reminder <Icon name="heart" size={17} />
            </button>
          </div>
        </section>
        <section className="afterwards">
          <Icon name="heart" size={26} />
          <span className="exam-eyebrow">AND WHEN IT’S OVER</span>
          <h2>
            The first thing I want to know is:
            <br />
            <em>“How are you?”</em>
          </h2>
          <p>
            We can talk about the paper. Or something completely different.
            <br />
            You can come back exactly as you are.
          </p>
          <p className="afterwards-script">
            All my good wishes for 29 November.
            <br />
            All my love, for every day after.
          </p>
        </section>
        <footer className="exam-footer">
          <span>
            always, me <Icon name="heart" size={13} />
          </span>
          <button type="button" onClick={onLock}>
            <Icon name="lock" size={12} />
            Close my little world
          </button>
        </footer>
      </main>
      <dialog
        ref={dialog}
        className="exam-letter-dialog"
        aria-labelledby="letter-title"
        onCancel={close}
        onClose={() => {
          if (open) close();
        }}
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
      >
        <button
          className="exam-dialog-close"
          aria-label="Close letter"
          onClick={close}
        >
          <Icon name="close" size={19} />
        </button>
        <article className="exam-letter">
          <span className="exam-letter-seal">
            <Icon name="heart" size={24} />
          </span>
          <span className="exam-eyebrow">FOR YOUR BIG DAY, WITH LOVE</span>
          <h2 id="letter-title">{letter.title}</h2>
          <p className="letter-salutation">{letter.salutation}</p>
          {letter.paragraphs.map((text, i) => (
            <p key={i}>{text}</p>
          ))}
          <p className="letter-signature">{letter.closing}</p>
          <div className="letter-end">
            <span>Keep this close. Read it again if you need.</span>
            <button onClick={close}>
              All the love <Icon name="heart" size={15} />
            </button>
          </div>
        </article>
      </dialog>
    </>
  );
}
