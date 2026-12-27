'use client';

import { FormEvent, useState } from 'react';
import { MERIDIAN_URL } from '@/content/site';

export function Newsletter() {
  const [message, setMessage] = useState('One thoughtful email when new guides are published. No noise.');
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage('Thanks for your interest — subscriptions open soon. Meanwhile, explore the free tools at meridianparagon.com.');
  }
  return <section className="newsletter" id="newsletter"><div className="eyebrow">The SiliconCrown dispatch</div><h2>Deep guides.<br/>Delivered thoughtfully.</h2><p>New computer science and technology guides from our editors, plus free tools from <a href={MERIDIAN_URL} target="_blank" rel="noopener noreferrer">MeridianParagon</a> worth trying.</p><form className="email-form" onSubmit={submit}><input type="email" placeholder="Your email address" required aria-label="Your email address"/><button type="submit">I’m in ↗</button></form><div className="newsletter-msg" aria-live="polite">{message}</div></section>;
}
