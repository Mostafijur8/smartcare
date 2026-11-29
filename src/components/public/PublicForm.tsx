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

  if (sent) return <div className="form-success" role="status"><span>✓</span><div><strong>{appointment ? "Request received" : "Message received"}</strong><p>{appointment ? "This is a demo request. Our team would follow up to confirm a time." : "Thanks for reaching out. This demo form does not send your message yet."}</p><button type="button" className="text-button" onClick={() => setSent(false)}>Send another</button></div></div>;

  return (
    <form className="smart-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>Full name<Input name="name" autoComplete="name" placeholder="Your name" required /></label>
        <label>Email address<Input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
        <label>Phone number<Input name="phone" type="tel" autoComplete="tel" placeholder="(555) 000-0000" required /></label>
        {appointment ? <>
          <label>Department<select name="department" defaultValue="" required><option value="" disabled>Select a department</option><option>Primary Care</option><option>Heart &amp; Vascular</option><option>Women’s Health</option><option>Neurosciences</option><option>Bone &amp; Joint</option></select></label>
          <label>Preferred date<Input name="date" type="date" required /></label>
          <label>Preferred time<select name="time" defaultValue="" required><option value="" disabled>Select a time</option><option>Morning</option><option>Afternoon</option><option>Flexible</option></select></label>
        </> : <label>Subject<Input name="subject" placeholder="How can we help?" required /></label>}
        <label className="form-full">{appointment ? "Anything you’d like us to know?" : "Message"}<textarea name="message" rows={4} placeholder={appointment ? "Optional note for our scheduling team" : "Write your message here"} /></label>
      </div>
      <p className="form-note">Please don’t include urgent or sensitive medical information in this demo form.</p>
      <Button className="form-submit" type="submit">{appointment ? "Request an appointment" : "Send message"}<span aria-hidden="true">↗</span></Button>
    </form>
  );
}
