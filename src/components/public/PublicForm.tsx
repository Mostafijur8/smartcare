"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

type FormKind = "contact" | "appointment";

export function PublicForm({ kind }: { kind: FormKind }) {
  const [sent, setSent] = useState(false);
  const appointment = kind === "appointment";
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  }

  if (sent) return <div className="form-success [display:flex] [gap:13px] [padding:18px] [border-radius:12px] [background:linear-gradient(130deg,#eff9f3,#e5f5ed)] [color:#32594f] [border:1px_solid_#d3e9dd] [&_>_span]:[width:28px] [&_>_span]:[height:28px] [&_>_span]:[flex:0_0_28px] [&_>_span]:[display:grid] [&_>_span]:[place-items:center] [&_>_span]:[border-radius:50%] [&_>_span]:[background:#d1ece2] [&_>_span]:[color:#0b8879] [&_>_span]:[font-weight:700] [&_strong]:[font-size:13px] [&_p]:[margin:5px_0_10px] [&_p]:[color:#6d827b] [&_p]:[font-size:11px] [&_p]:[line-height:1.65]" role="status"><span>✓</span><div><strong>{appointment ? "Request received" : "Message received"}</strong><p>{appointment ? "This is a demo request. Our team would follow up to confirm a time." : "Thanks for reaching out. This demo form does not send your message yet."}</p><button type="button" className="text-button [padding:0] [border:0] [background:none] [color:#087e78] [font:inherit] [font-size:12px] [font-weight:650] [cursor:pointer] [text-decoration:underline] [text-underline-offset:3px]" onClick={() => setSent(false)}>Send another</button></div></div>;

  return (
    <form className="smart-form [display:grid] [gap:18px] [&_label]:[display:grid] [&_label]:[gap:7px] [&_label]:[color:#48665f] [&_label]:[font-size:11px] [&_label]:[font-weight:650] [&_input]:[width:100%] [&_input]:[min-height:45px] [&_input]:[padding:11px_12px] [&_input]:[border:1px_solid_#dfe8e4] [&_input]:[border-radius:9px] [&_input]:[background:#fff] [&_input]:[color:#294b44] [&_input]:[font:inherit] [&_input]:[font-size:12px] [&_input]:[font-weight:400] [&_input]:[outline:none] [&_input]:[border-color:#dbe7e1] [&_input]:[transition:border-color_.18s_ease,box-shadow_.18s_ease,background_.18s_ease] [&_select]:[width:100%] [&_select]:[min-height:45px] [&_select]:[padding:11px_12px] [&_select]:[border:1px_solid_#dfe8e4] [&_select]:[border-radius:9px] [&_select]:[background:#fff] [&_select]:[color:#294b44] [&_select]:[font:inherit] [&_select]:[font-size:12px] [&_select]:[font-weight:400] [&_select]:[outline:none] [&_select]:[border-color:#dbe7e1] [&_select]:[transition:border-color_.18s_ease,box-shadow_.18s_ease,background_.18s_ease] [&_textarea]:[width:100%] [&_textarea]:[min-height:105px] [&_textarea]:[padding:11px_12px] [&_textarea]:[border:1px_solid_#dfe8e4] [&_textarea]:[border-radius:9px] [&_textarea]:[background:#fff] [&_textarea]:[color:#294b44] [&_textarea]:[font:inherit] [&_textarea]:[font-size:12px] [&_textarea]:[font-weight:400] [&_textarea]:[outline:none] [&_textarea]:[resize:vertical] [&_textarea]:[border-color:#dbe7e1] [&_textarea]:[transition:border-color_.18s_ease,box-shadow_.18s_ease,background_.18s_ease] [&_input:focus]:[border-color:#0f9b87] [&_input:focus]:[box-shadow:0_0_0_4px_#0f9b8718] [&_select:focus]:[border-color:#0f9b87] [&_select:focus]:[box-shadow:0_0_0_4px_#0f9b8718] [&_textarea:focus]:[border-color:#0f9b87] [&_textarea:focus]:[box-shadow:0_0_0_4px_#0f9b8718] [&_>_.form-note]:[margin:-5px_0_0] [&_>_.button]:[justify-self:start] [&_>_.button]:[border:0] [&_>_.button]:[cursor:pointer] [&_input:hover]:[border-color:#b7d1c6] [&_select:hover]:[border-color:#b7d1c6] [&_textarea:hover]:[border-color:#b7d1c6]" onSubmit={handleSubmit}>
      <div className="form-grid [display:grid] [grid-template-columns:1fr_1fr] [gap:17px_14px] max-[760px]:[grid-template-columns:1fr]">
        <label>Full name<Input name="name" autoComplete="name" placeholder="Your name" required /></label>
        <label>Email address<Input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
        <label>Phone number<Input name="phone" type="tel" autoComplete="tel" placeholder="(555) 000-0000" required /></label>
        {appointment ? <>
          <label>Department<select name="department" defaultValue="" required><option value="" disabled>Select a department</option><option>Primary Care</option><option>Heart &amp; Vascular</option><option>Women’s Health</option><option>Neurosciences</option><option>Bone &amp; Joint</option></select></label>
          <label>Preferred date<Input name="date" type="date" required /></label>
          <label>Preferred time<select name="time" defaultValue="" required><option value="" disabled>Select a time</option><option>Morning</option><option>Afternoon</option><option>Flexible</option></select></label>
        </> : <label>Subject<Input name="subject" placeholder="How can we help?" required /></label>}
        <label className="form-full [grid-column:1/-1] max-[760px]:[grid-column:auto]">{appointment ? "Anything you’d like us to know?" : "Message"}<textarea name="message" rows={4} placeholder={appointment ? "Optional note for our scheduling team" : "Write your message here"} /></label>
      </div>
      <p className="form-note [color:#899994] [font-size:10px] [line-height:1.6]">Please don’t include urgent or sensitive medical information in this demo form.</p>
      <Button className="form-submit" type="submit">{appointment ? "Request an appointment" : "Send message"}<span aria-hidden="true">↗</span></Button>
    </form>
  );
}
