'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function AuthForm({ mode }: { mode: 'login' | 'register' | 'forgot' | 'reset' | 'verify' }) {
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");
  const titles = {
    login: 'Welcome back',
    register: 'Create your account',
    forgot: 'Reset your password',
    reset: 'Choose a new password',
    verify: 'Verify your email',
  };
  const descriptions = {
    login: 'Sign in to continue to your care space.',
    register: 'Start with a patient account. Staff accounts are created by an administrator.',
    forgot: 'We’ll help you get back into your account.',
    reset: 'Choose a strong password you haven’t used before.',
    verify: 'Check your inbox for a verification link.',
  };
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mode === 'register') {
      const formData = new FormData(event.currentTarget);
      if (formData.get('password') !== formData.get('confirmPassword')) {
        setFormError('Your passwords don’t match yet.');
        return;
      }
    }
    setFormError("");
    setSubmitted(true);
  }

  return (
    <main className="auth-page [min-height:calc(100vh_-_80px)] [display:grid] [place-items:center] [padding:48px_20px] [background:radial-gradient(ellipse_at_8%_10%,#dff2e9_0,transparent_36%),radial-gradient(ellipse_at_92%_90%,#e6eee7_0,transparent_38%),#f6f9f7] [position:relative] [isolation:isolate] [overflow:hidden] max-[760px]:[min-height:calc(100vh_-_68px)] max-[760px]:[padding:25px_15px]">
      <section className="auth-card [width:min(100%,460px)] [padding:42px] [border:1px_solid_#e1ebe7] [border-radius:20px] [background:#fff] [box-shadow:0_26px_80px_#153e3915] [position:relative] [overflow:hidden] [border-color:#e0ebe5] max-[760px]:[padding:31px_22px] [&_>_.eyebrow]:[font-size:8px] [&_h1]:[margin:15px_0_8px] [&_h1]:[color:#20443d] [&_h1]:[font-size:30px] [&_h1]:[letter-spacing:-1px] [&_>_p]:[margin:0_0_25px] [&_>_p]:[color:#788b85] [&_>_p]:[font-size:12px] [&_>_p]:[line-height:1.7] [&_>_.form-note]:[display:block] [&_>_.form-note]:[text-align:center] [&_>_.form-note]:[margin:0] [&::before]:[position:absolute] [&::before]:[right:-65px] [&::before]:[top:-90px] [&::before]:[width:190px] [&::before]:[height:190px] [&::before]:[border:1px_solid_#75b19d38] [&::before]:[border-radius:50%] [&::before]:[box-shadow:0_0_0_20px_#75b19d0c,0_0_0_42px_#75b19d08] [&::before]:[pointer-events:none] [&_>_*]:[position:relative] [&_>_h1]:[letter-spacing:-1.4px]">
        <Link href="/" className="auth-back [display:inline-block] [margin-bottom:35px] [color:#68817a] [text-decoration:none] [font-size:11px] max-[760px]:[margin-bottom:27px]">
          ← Back to SmartCare
        </Link>
        <span className="eyebrow [display:flex] [align-items:center] [gap:9px] [color:#67817c] [font-size:10px] [letter-spacing:1.55px] [font-weight:750]">
          <span className="eyebrow-dot [width:7px] [height:7px] [border-radius:50%] [background:#17a99a] [box-shadow:0_0_0_4px_#d7efea]" />
          YOUR CARE, IN ONE PLACE
        </span>
        <h1>{titles[mode]}</h1>
        <p>{descriptions[mode]}</p>
        {submitted ? (
          <div className="form-success [display:flex] [gap:13px] [padding:18px] [border-radius:12px] [background:linear-gradient(130deg,#eff9f3,#e5f5ed)] [color:#32594f] [border:1px_solid_#d3e9dd] [&_>_span]:[width:28px] [&_>_span]:[height:28px] [&_>_span]:[flex:0_0_28px] [&_>_span]:[display:grid] [&_>_span]:[place-items:center] [&_>_span]:[border-radius:50%] [&_>_span]:[background:#d1ece2] [&_>_span]:[color:#0b8879] [&_>_span]:[font-weight:700] [&_strong]:[font-size:13px] [&_p]:[margin:5px_0_10px] [&_p]:[color:#6d827b] [&_p]:[font-size:11px] [&_p]:[line-height:1.65]" role="status">
            <span>✓</span>
            <div>
              <strong>Demo form submitted</strong>
              <p>Authentication will be connected in a later project phase.</p>
            </div>
          </div>
        ) : (
          <form className="smart-form auth-form [display:grid] [gap:18px] [gap:16px] [&_label]:[display:grid] [&_label]:[gap:7px] [&_label]:[color:#48665f] [&_label]:[font-size:11px] [&_label]:[font-weight:650] [&_input]:[width:100%] [&_input]:[min-height:45px] [&_input]:[padding:11px_12px] [&_input]:[border:1px_solid_#dfe8e4] [&_input]:[border-radius:9px] [&_input]:[background:#fff] [&_input]:[color:#294b44] [&_input]:[font:inherit] [&_input]:[font-size:12px] [&_input]:[font-weight:400] [&_input]:[outline:none] [&_input]:[border-color:#dbe7e1] [&_input]:[transition:border-color_.18s_ease,box-shadow_.18s_ease,background_.18s_ease] [&_select]:[width:100%] [&_select]:[min-height:45px] [&_select]:[padding:11px_12px] [&_select]:[border:1px_solid_#dfe8e4] [&_select]:[border-radius:9px] [&_select]:[background:#fff] [&_select]:[color:#294b44] [&_select]:[font:inherit] [&_select]:[font-size:12px] [&_select]:[font-weight:400] [&_select]:[outline:none] [&_select]:[border-color:#dbe7e1] [&_select]:[transition:border-color_.18s_ease,box-shadow_.18s_ease,background_.18s_ease] [&_textarea]:[width:100%] [&_textarea]:[min-height:105px] [&_textarea]:[padding:11px_12px] [&_textarea]:[border:1px_solid_#dfe8e4] [&_textarea]:[border-radius:9px] [&_textarea]:[background:#fff] [&_textarea]:[color:#294b44] [&_textarea]:[font:inherit] [&_textarea]:[font-size:12px] [&_textarea]:[font-weight:400] [&_textarea]:[outline:none] [&_textarea]:[resize:vertical] [&_textarea]:[border-color:#dbe7e1] [&_textarea]:[transition:border-color_.18s_ease,box-shadow_.18s_ease,background_.18s_ease] [&_input:focus]:[border-color:#0f9b87] [&_input:focus]:[box-shadow:0_0_0_4px_#0f9b8718] [&_select:focus]:[border-color:#0f9b87] [&_select:focus]:[box-shadow:0_0_0_4px_#0f9b8718] [&_textarea:focus]:[border-color:#0f9b87] [&_textarea:focus]:[box-shadow:0_0_0_4px_#0f9b8718] [&_>_.form-note]:[margin:-5px_0_0] [&_>_.button]:[justify-self:start] [&_>_.button]:[border:0] [&_>_.button]:[cursor:pointer] [&_input:hover]:[border-color:#b7d1c6] [&_select:hover]:[border-color:#b7d1c6] [&_textarea:hover]:[border-color:#b7d1c6]" onSubmit={handleSubmit}>
            {mode === 'register' && (
              <label>
                Full name
                <Input name="name" autoComplete="name" placeholder="Your name" required />
              </label>
            )}
            {mode !== 'verify' && (
              <label>
                Email address
                <Input
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                />
              </label>
            )}
            {(mode === 'login' || mode === 'register' || mode === 'reset') && (
              <label>
                Password
                <Input
                  name="password"
                  type="password"
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  minLength={8}
                  placeholder="At least 8 characters"
                  required
                />
              </label>
            )}
            {mode === 'register' && (
              <label>
                Confirm password
                <Input
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  minLength={8}
                  placeholder="Enter your password again"
                  required
                />
              </label>
            )}
            {formError && <p className="auth-error [margin:0] [padding:10px_12px] [border-radius:7px] [background:#fff0ed] [color:#a44b38] [font-size:11px]" role="alert">{formError}</p>}
            {mode === 'login' && (
              <div className="auth-inline [display:flex] [align-items:center] [justify-content:space-between] [&_>_a]:[color:#087e78] [&_>_a]:[font-size:11px] [&_>_a]:[font-weight:650] [&_>_a]:[text-decoration:none]">
                <label className="check-label [display:flex!important] [align-items:center] [gap:6px!important] [&_input]:[width:12px] [&_input]:[min-height:12px] [&_input]:[accent-color:#087e78]">
                  <input
                    type="checkbox"
                    name="remember"
                    style={{ width: 12, height: 12, minHeight: 0, padding: 0, margin: 0, flexShrink: 0 }}
                  />
                  Remember me
                </label>
                <Link href="/forgot-password">Forgot password?</Link>
              </div>
            )}
            <Button className="auth-submit [width:100%] [border:0] [cursor:pointer]" type="submit">
              {mode === 'login'
                ? 'Sign in'
                : mode === 'register'
                  ? 'Create account'
                  : mode === 'verify'
                    ? 'Resend verification email'
                    : 'Continue'}
              <span aria-hidden="true">↗</span>
            </Button>
          </form>
        )}
        <div className="auth-switch [margin:23px_0_15px] [padding-top:20px] [border-top:1px_solid_#e7eeeb] [text-align:center] [color:#7a8c86] [font-size:11px] [&_a]:[color:#087e78] [&_a]:[font-size:11px] [&_a]:[font-weight:650] [&_a]:[text-decoration:none]">
          {mode === 'login' ? (
            <>
              New to SmartCare? <Link href="/register">Create an account</Link>
            </>
          ) : mode === 'register' ? (
            <>
              Already have an account? <Link href="/login">Sign in</Link>
            </>
          ) : (
            <Link href="/login">Back to sign in</Link>
          )}
        </div>
        <small className="form-note [color:#899994] [font-size:10px] [line-height:1.6]">
          This is a visual demo. No account details are sent or stored.
        </small>
      </section>
    </main>
  );
}
