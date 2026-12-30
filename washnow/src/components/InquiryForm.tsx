"use client";
import { useState } from "react";
import { business } from "@/data/business";
import { summaryMessage, whatsappUrl } from "@/lib/whatsapp";

export function InquiryForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [tried, setTried] = useState(false);
  const [ready, setReady] = useState(false);
  const text = summaryMessage("Inquiry from the Wash Now website", [["Name", name.trim()], ["Message", message.trim()]]);

  return (
    <form noValidate className="panel" onSubmit={(e) => { e.preventDefault(); setTried(true); setReady(!!name.trim() && !!message.trim()); }}>
      <h2 className="!text-3xl">Send an inquiry</h2>
      <label className="mt-5 block font-semibold">Your name
        <input className="field" autoComplete="name" value={name} aria-invalid={tried && !name.trim()} onChange={(e) => { setName(e.target.value); setReady(false); }} />
        {tried && !name.trim() && <span className="error block">Enter your name.</span>}
      </label>
      <label className="mt-4 block font-semibold">Your question
        <textarea className="field" rows={4} value={message} aria-invalid={tried && !message.trim()} onChange={(e) => { setMessage(e.target.value); setReady(false); }} />
        {tried && !message.trim() && <span className="error block">Write your question.</span>}
      </label>
      {!ready ? <button type="submit" className="btn btn-primary mt-5 w-full">Review Message</button> : (
        <div className="mt-5 rounded-2xl bg-sage p-5" role="status">
          <p className="whitespace-pre-line break-words">{text}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a className="btn btn-primary" target="_blank" rel="noopener noreferrer" href={whatsappUrl(text)}>Send on WhatsApp</a>
            <a className="btn btn-line" href={`mailto:${business.email}?subject=${encodeURIComponent("Wash Now inquiry")}&body=${encodeURIComponent(text)}`}>Send by email</a>
          </div>
        </div>
      )}
    </form>
  );
}
