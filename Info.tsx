import chilli from './chilli.jpg';
import { FaWhatsapp } from 'react-icons/fa';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useCatalog } from './Catalog';
import { useSeo } from './useSeo';
import { callLink, waLink } from './format';

function Page({ title, children }: { title: string; children: ReactNode }) {
  useSeo(title, `${title} – ChendakeMart`);
  return (
    <article className="wrap narrow">
      <h1>{title}</h1>
      {children}
    </article>
  );
}

export function About() {
  return (
    <Page title="About Our Farm">
      <p>ChendakeMart sells produce from our own farm directly to customers. We begin with fresh green chillies, with onions, tomatoes and other vegetables to follow.</p>
      <p>Buying direct means you can ask us about your order, and we answer ourselves.</p>
      <img className="big" src={chilli} alt="Long fresh green chillies" loading="lazy" />
    </Page>
  );
}

export function Contact() {
  const { settings } = useCatalog();
  return (
    <Page title="Contact Us">
      <p>The quickest way to reach us is WhatsApp.</p>
      <a className="btn wa" href={waLink('Hello ChendakeMart, I have a question.')} target="_blank" rel="noreferrer">
        <FaWhatsapp size={19} /> Chat on WhatsApp
      </a>
      <p><a className="btn" href={callLink}>Call: 9623616575</a></p>
      {settings.farm_address && <p><b>Farm address:</b> {settings.farm_address}</p>}
    </Page>
  );
}

export function Delivery() {
  const { settings } = useCatalog();
  return (
    <Page title="Delivery Information">
      <p>{settings.delivery_info}</p>
      <p>Please check your produce when it arrives and report problems the same day.</p>
    </Page>
  );
}

export function Privacy() {
  return (
    <Page title="Privacy Policy">
      <p>We collect your name, mobile number, address and order details only to prepare and deliver your order and to contact you about it.</p>
      <p>Orders sent on WhatsApp are also handled under WhatsApp’s own policy. This website has no customer database.</p>
      <p>Your browser stores your cart, theme and order history on your device. We do not sell your data. Message us on WhatsApp to ask for your data to be corrected or deleted.</p>
    </Page>
  );
}

export function Terms() {
  return (
    <Page title="Terms & Conditions">
      <p>An order is confirmed only after we accept it on WhatsApp. Prices and availability of fresh produce change with the harvest.</p>
      <p>Online payments count as received only after we verify them. If we cannot supply a confirmed order, any verified payment is refunded.</p>
      <p>Cancel before dispatch by messaging us.</p>
    </Page>
  );
}

export function NotFound() {
  return (
    <Page title="Page Not Found">
      <p>This page does not exist.</p>
      <Link className="btn" to="/">Go home</Link>
    </Page>
  );
}
