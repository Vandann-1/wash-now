"use client";
import { useState } from "react";
import { areas } from "@/data/content";
import { areaMessage, whatsappUrl } from "@/lib/whatsapp";

export function AreaChecker() {
  const [area, setArea] = useState("");
  const [other, setOther] = useState("");
  const [society, setSociety] = useState("");
  const chosen = area === "other" ? other.trim() : area;
  const verified = areas.find((a) => a.name === area)?.verified;

  return (
    <div className="panel">
      <h3>Check your location</h3>
      <label className="mt-5 block font-semibold">Your area
        <select className="field" value={area} onChange={(e) => setArea(e.target.value)}>
          <option value="">Choose an area</option>
          {areas.map((a) => <option key={a.name}>{a.name}</option>)}
          <option value="other">Somewhere else nearby</option>
        </select>
      </label>
      {area === "other" && (
        <label className="mt-4 block font-semibold">Area name
          <input className="field" value={other} onChange={(e) => setOther(e.target.value)} />
        </label>
      )}
      <label className="mt-4 block font-semibold">Society or apartment name <span className="font-normal text-moss">(optional)</span>
        <input className="field" value={society} onChange={(e) => setSociety(e.target.value)} autoComplete="street-address" />
      </label>
      <div aria-live="polite">
        {chosen ? (
          <div className="mt-5 rounded-2xl bg-sage p-5">
            <p className="font-semibold">
              {verified ? `Yes, we come to ${chosen}.` : `We need to confirm ${chosen} for your address.`}
            </p>
            <a className="btn btn-primary mt-3 w-full" target="_blank" rel="noopener noreferrer" href={whatsappUrl(areaMessage(chosen, society.trim()))}>
              {verified ? "Book on WhatsApp" : "Ask on WhatsApp"}
            </a>
          </div>
        ) : <p className="mt-5 text-moss">Choose your area to continue.</p>}
      </div>
    </div>
  );
}
