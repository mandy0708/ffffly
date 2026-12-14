"use client";

import { useEffect, useRef, useState } from "react";

export function CopyContact({ value, label, href, children }: { value: string; label: string; href: string; children: React.ReactNode }) {
  const [message, setMessage] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setMessage(`${label}已复制`);
    } catch { setMessage("复制未成功，请长按文字复制"); }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(""), 2200);
  }
  return <><button className="contact-copy" onClick={copy} type="button" aria-label={`复制${label} ${value}`}>{children}</button><a className="contact-direct" href={href}>{label === "电话" ? "拨打电话" : "发送邮件"}</a><span className="contact-copy-toast" role="status" aria-live="polite">{message}</span></>;
}
