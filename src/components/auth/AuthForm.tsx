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
    <main className="auth-page">
      <section className="auth-card">
        <Link href="/" className="auth-back">
          ← Back to SmartCare
        </Link>
        <span className="eyebrow">
          <span className="eyebrow-dot" />
          YOUR CARE, IN ONE PLACE
        </span>
        <h1>{titles[mode]}</h1>
        <p>{descriptions[mode]}</p>
        {submitted ? (
          <div className="form-success" role="status">
            <span>✓</span>
            <div>
              <strong>Demo form submitted</strong>
              <p>Authentication will be connected in a later project phase.</p>
            </div>
          </div>
        ) : (
          <form className="smart-form auth-form" onSubmit={handleSubmit}>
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
            {formError && <p className="auth-error" role="alert">{formError}</p>}
            {mode === 'login' && (
              <div className="auth-inline">
                <label className="check-label">
                  <input type="checkbox" name="remember" />
                  Remember me
                </label>
                <Link href="/forgot-password">Forgot password?</Link>
              </div>
            )}
            <Button className="auth-submit" type="submit">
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
        <div className="auth-switch">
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
        <small className="form-note">
          This is a visual demo. No account details are sent or stored.
        </small>
      </section>
    </main>
  );
}
