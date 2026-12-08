import { useState } from 'react';
import { Link } from 'react-router-dom';
import VisitForm from './VisitForm.jsx';

export const HOME = '/rooftop-solar-for-home-goa';
export const HOTEL = '/solar-panels-for-hotels-goa';
const img = (id) => `https://static.wixstatic.com/media/0839ad_${id}~mv2.jpg`;
const HOUSE = img('54c154b89e964c149921549cae0298ae');
const BUSINESS = img('92e052bfb6e047558a122b20004e6477');

const Hero = ({ title, text, src, alt, cta }) => (
  <div className="hero"><img src={src} alt={alt} /><div><h1>{title}</h1><p>{text}</p>{cta && <a className="button" href="#visit">Request a site visit</a>}</div></div>
);
const Choice = ({ options, value, onChange }) => (
  <div className="choice">{options.map(([v, t]) => <button type="button" key={v} aria-pressed={value === v} onClick={() => onChange(v)}>{t}</button>)}</div>
);

export function Home() {
  const [kind, setKind] = useState('home');
  const home = kind === 'home';
  return (<>
    <Hero title="Solar company in Goa for homes and businesses" text="Suncoast Energy designs and installs rooftop solar. Start with the property you want to power." src={BUSINESS} alt="Commercial solar installation" />
    <section><h2>What are you powering?</h2>
      <Choice value={kind} onChange={setKind} options={[['home', 'My home'], ['hotel', 'My hotel']]} />
      <article aria-live="polite"><img src={home ? HOUSE : BUSINESS} alt={home ? 'Residential rooftop solar' : 'Commercial rooftop solar'} />
        <h3>{home ? 'Reduce what you buy from the grid' : 'Use solar while your hotel is busy in daylight'}</h3>
        <p>{home ? 'See how rooftop solar works and whether you need a battery.' : 'Check roof space, daytime use and disruption to guests.'}</p>
        <Link className="button" to={home ? HOME : HOTEL}>{home ? 'Explore rooftop solar for homes' : 'Explore solar panels for hotels'}</Link></article>
    </section></>);
}

export function Residential() {
  const [time, setTime] = useState('day');
  const [cuts, setCuts] = useState('rare');
  const flow = { day: [' Panels', ' Your home', ' Extra goes to the grid'], night: [' Grid', ' Your home'], cut: [' Battery', ' Essential loads'] };
  return (<>
    <Hero cta title="Rooftop solar for your home in Goa" text="Panels make electricity in daylight. Your home uses it first, which can reduce your bill." src={HOUSE} alt="Rooftop solar for a home" />
    <section><h2>Where does your power come from?</h2>
      <Choice value={time} onChange={setTime} options={[['day', 'Sunny day'], ['night', 'Night'], ['cut', 'Power cut']]} />
      <ol className="flow" aria-live="polite">{flow[time].map((s) => <li key={s}>{s}</li>)}</ol>
      <p>{time === 'cut' ? 'This needs a battery and a compatible inverter. A standard grid-tied system switches off during a power cut.' : 'This shows a grid-tied system. Export credit depends on your approved metering arrangement.'}</p></section>
    <section><h2>Might a battery help?</h2><p>How much do power cuts affect your home?</p>
      <Choice value={cuts} onChange={setCuts} options={[['rare', 'Rarely'], ['often', 'Often'], ['critical', 'I have essential equipment']]} />
      <p className="advice" aria-live="polite">{{ rare: 'Start by comparing a system without a battery. It usually costs less.', often: 'Ask for a quote with and without backup. List what must stay on.', critical: 'Discuss backup with your installer. Share each device’s wattage and the hours it must run.' }[cuts]}</p></section>
    <section><h2>Prepare for your site visit</h2>
      {['Recent electricity bills (ideally 12 months)', 'Safe access to the roof and meter', 'Notes on shade from trees or buildings', 'Appliances you want on backup', 'Owner or housing society permission'].map((t) => <label className="check" key={t}><input type="checkbox" />{t}</label>)}</section>
    <p>Running a guesthouse? Read about <Link to={HOTEL}>solar panels for hotels in Goa</Link>.</p>
    <VisitForm key="home" options={[['home', 'Independent house or villa'], ['apartment', 'Apartment or housing society']]} />
  </>);
}

export function Hotel() {
  const [area, setArea] = useState(300);
  const kw = Math.round(area / 10);
  const faqs = [
    ['Will installation disturb guests?', 'Agree work hours, access routes and any shutdown window before work starts. Plan around peak occupancy.'],
    ['Will solar run the hotel during a power cut?', 'Not by itself. Backup or generator integration must be designed for your essential loads.'],
    ['How is payback worked out?', 'From your tariff, daytime use, system cost, export terms and maintenance. Ask for the assumptions in writing.'],
    ['What about monsoon and sea air?', 'Output falls on cloudy days. Ask about corrosion-resistant mounting, wind loading, drainage and cleaning.'],
    ['What should we have ready?', 'Twelve months of bills, roof drawings, sanctioned load, generator details and your busy season.']];
  return (<>
    <Hero cta title="Solar panels for hotels in Goa" text="Cooling, laundry, pumps and kitchens can use solar power during the day. Find out what your roof could support." src={BUSINESS} alt="Commercial solar installation" />
    <section><h2>How large could your system be?</h2>
      <label htmlFor="area">Shade-free roof area: <b>{area} m²</b></label>
      <input id="area" type="range" min="50" max="1000" step="10" value={area} onChange={(e) => setArea(+e.target.value)} />
      <p className="advice">About {kw} kWp, producing roughly {(kw * 110).toLocaleString('en-IN')} units a month.</p>
      <small>Illustrative only: assumes 10 m² per kWp and 110 units per kWp per month. Season, shade and design change the result.</small>
      <p><a className="button" href="#visit">Check my roof on site</a></p></section>
    <section><h2>Questions hotel owners ask</h2>{faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
    <p>Looking for your own house? See <Link to={HOME}>rooftop solar for homes in Goa</Link>.</p>
    <VisitForm key="hotel" options={[['hotel', 'Hotel or resort'], ['other-business', 'Other business']]} />
  </>);
}
