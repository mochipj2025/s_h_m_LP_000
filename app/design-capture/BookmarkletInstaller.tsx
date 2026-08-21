"use client";

import { useEffect, useRef, useState } from "react";
import { bookmarkletHref } from "./bookmarklet";
import styles from "./design-capture.module.css";

export function BookmarkletInstaller() {
  const bookmarkRef = useRef<HTMLAnchorElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    bookmarkRef.current?.setAttribute("href", bookmarkletHref);
  }, []);

  async function copyBookmarklet() {
    await navigator.clipboard.writeText(bookmarkletHref);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className={styles.installActions}>
      <a
        ref={bookmarkRef}
        className={styles.bookmarklet}
        draggable
        href="#install"
        onClick={(event) => event.preventDefault()}
        aria-label="Design Capture ブックマークレット。ブックマークバーへドラッグしてください"
      >
        <span className={styles.bookmarkletDot} aria-hidden="true" />
        Design Capture
        <span aria-hidden="true">↗</span>
      </a>
      <button className={styles.copyButton} type="button" onClick={copyBookmarklet}>
        {copied ? "コピーしました" : "リンクをコピー"}
      </button>
    </div>
  );
}
