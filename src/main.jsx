import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/cormorant-garamond/wght.css';
import '@fontsource-variable/cormorant-garamond/wght-italic.css';
import './style.css';

const art = (name) => `${import.meta.env.BASE_URL}art/${name}`;

// Coordinates in the cover collage are in the original 390px artboard.
function Art({ file, ...position }) {
  return <image href={art(file)} preserveAspectRatio="none" {...position} />;
}

function Cover() {
  return <header>
    <h1 className="visually-hidden">Юлия и Никита — мы женимся!</h1>
    <svg className="cover-art" viewBox="0 0 390 405" role="img" aria-label="Save the Date. Юлия и Никита: наша фотография и момент предложения. У нас большие планы на май!">
      <defs>
        <mask id="portrait-mask" maskUnits="userSpaceOnUse" x="26" y="72" width="185" height="224" style={{maskType: 'alpha'}}>
          <Art file="photo-mask.svg" x="26.5" y="73" width="182.65" height="221.15" />
        </mask>
        <clipPath id="proposal-crop"><rect width="160" height="129" /></clipPath>
      </defs>
      <text x="195" y="38" textAnchor="middle" className="save-date">SAVE THE DATE</text>
      <Art file="corner.png" x="-17" y="-17" width="211" height="70" transform="rotate(3.19 88 18)" />
      <Art file="line-left.svg" x="84" y="33.5" width="19" height="1" />
      <Art file="line-right.svg" x="287" y="33.5" width="19" height="1" />
      <Art file="frame-outer.svg" x="19.16" y="65.24" width="197.18" height="236.87" />
      <Art file="frame-inner.svg" x="22.56" y="68.63" width="190.38" height="230.09" />
      <Art file="portrait.png" x="9.53" y="29.43" width="216.29" height="324.56" mask="url(#portrait-mask)" />
      <Art file="hearts.svg" x="220" y="68" width="37" height="26" transform="rotate(-28 238 81)" />
      <Art file="names.svg" x="220.78" y="92.82" width="155" height="108" />
      <rect x="206" y="256" width="161" height="132" fill="#f5f1e8" transform="rotate(9 286 322)" />
      <g transform="translate(184.92 225) rotate(8.88)" className="polaroid">
        <g clipPath="url(#proposal-crop)">
          <Art file="proposal.png" x="-17.5" y="-158" width="171" height="300" />
          <Art file="polaroid.svg" width="160" height="129" />
        </g>
      </g>
      <Art file="tape.png" x="223" y="225" width="89" height="30" opacity=".6" />
      <Art file="heart.svg" x="334" y="210" width="18" height="19" transform="rotate(12 343 219)" />
      <Art file="brush.svg" x="13" y="325" width="150" height="41" transform="rotate(-16.28 88 345)" />
      <Art file="marrying.svg" x="19.9" y="315.14" width="138" height="67" />
      <Art file="little-heart.svg" x="-10.26" y="-9.11" width="20.52" height="18.22" transform="translate(30 321.8) rotate(22.12) scale(-1 1)" />
      <Art file="may.svg" x="74.79" y="382.09" width="241" height="24" />
    </svg>
    <div className="intro">
      <p>Мы очень хотим, чтобы в этот особенный для нас день рядом были наши любимые люди.</p>
      <p>Поэтому уже сейчас просим вас сохранить дату нашей свадьбы.</p>
      <p>А подробное приглашение мы пришлём чуть позже.</p>
    </div>
  </header>;
}

function Arrow({ chevron = false }) {
  return <svg className="action-arrow" viewBox="0 0 16 16" aria-hidden="true">
    <path d={chevron ? 'm3 6 5 5 5-5' : 'M3.5 12.5l9-9 M4.5 3.5h8v8'} />
  </svg>;
}

function WeddingDate() {
  return <section className="date" aria-labelledby="date-label">
    <h2 className="eyebrow" id="date-label">Дата нашей свадьбы</h2>
    <div className="date-number">
      <img className="rays" src={art('rays.svg')} alt="" />
      <time dateTime="2027-05-28">28.05.2027</time>
      <img className="circle" src={art('circle.svg')} alt="" />
    </div>
    <details className="calendar-options"><summary className="calendar">
      <img src={art('calendar.svg')} alt="" /><span>Добавить в календарь</span><Arrow chevron />
    </summary>
      <div className="calendar-links">
        <a href={'https://calendar.google.com/calendar/render?' + new URLSearchParams({
          action: 'TEMPLATE', text: 'Свадьба Юлии и Никиты', dates: '20270528/20270529',
          location: 'Ryabina House, ул. Рябиновка, 1, д. Филипповское, Московская область'
        })} target="_blank" rel="noreferrer">Google Календарь <Arrow /></a>
        <a href={`${import.meta.env.BASE_URL}wedding.ics`}>Открыть в календаре iPhone</a>
        <a href={`${import.meta.env.BASE_URL}wedding.ics`} download>Скачать для Outlook (.ics)</a>
      </div>
    </details>
    <div className="cloth-edge" />
  </section>;
}

function Venue() {
  return <section className="venue" aria-labelledby="venue-label">
    <h2 className="eyebrow" id="venue-label">Место проведения</h2>
    <div className="venue-details">
      <img src={art('house.svg')} alt="" />
      <div><h3>Ryabina House</h3><address>Чехов, Московская область<br />ул. Рябиновка, 1, д. Филипповское</address></div>
    </div>
    <a className="map" href="https://yandex.ru/profile/23065675363?lang=ru" target="_blank" rel="noreferrer">Посмотреть на карте <Arrow /></a>
  </section>;
}

const answers = ['Да, планирую быть!', 'Пока не могу сказать точно', 'К сожалению, не смогу'];

function Rsvp() {
  const [notice, setNotice] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const attempt = useRef(null);
  const pending = useRef(false);
  async function submit(event) {
    event.preventDefault();
    if (pending.current || submitted) return;
    const form = event.currentTarget;
    const name = form.elements.name.value.trim().replace(/\s+/g, ' ');
    if (!/^(?:\p{L}+(?:-\p{L}+)* ){2}\p{L}+(?:-\p{L}+)*$/u.test(name)) {
      form.elements.name.setCustomValidity('Введите фамилию, имя и отчество полностью, через пробел.');
      form.elements.name.reportValidity();
      return;
    }
    form.elements.name.value = name;
    const attendance = form.elements.attendance.value;
    const endpoint = import.meta.env.VITE_RSVP_URL ||
      'https://script.google.com/macros/s/AKfycbwh2LIbKQXC2TauTolvBtru4v2GQ4A4rWJbZm0SeCs7mKCmNWH22qqdpNys8DoGzC64/exec';
    if (attempt.current?.name !== name || attempt.current?.attendance !== attendance) {
      attempt.current = { name, attendance, id: crypto.randomUUID() };
    }
    pending.current = true;
    setSending(true);
    setNotice('');
    try {
      const response = await fetch(endpoint, {
        method: 'POST', body: new URLSearchParams(attempt.current),
        signal: AbortSignal.timeout(30000), credentials: 'omit'
      });
      if (!response.ok || (await response.json()).id !== attempt.current.id) throw new Error();
      setSubmitted(true);
      setNotice('Спасибо! Ваш ответ записан.');
    } catch {
      setNotice('Не удалось подтвердить запись. Проверьте соединение и попробуйте ещё раз.');
    } finally {
      pending.current = false;
      setSending(false);
    }
  }
  return <section className="rsvp" aria-labelledby="rsvp-heading">
    <h2 id="rsvp-heading"><img src={art('see-you.svg')} alt="Увидимся?" /></h2>
    <p>Поделитесь своими предварительными планами</p>
    <form onSubmit={submit}>
      <input className="name" name="name" autoComplete="name" aria-label="ФИО — фамилия, имя и отчество" placeholder="ФИО" required maxLength={150} disabled={sending || submitted} onInput={e => e.currentTarget.setCustomValidity('')} />
      <fieldset disabled={sending || submitted}><legend className="visually-hidden">Планируете ли вы быть на свадьбе?</legend>
        {answers.map(answer => <label key={answer}>
          <input type="radio" name="attendance" value={answer} required />{answer}
        </label>)}
      </fieldset>
      <button className="submit" disabled={sending || submitted}>{submitted ? 'Ответ записан' : sending ? 'Отправляем…' : 'Отправить ответ →'}</button>
    </form>
    <p className="note" role="status">{notice || 'Подробности и приглашение будут чуть позже.'}</p>
  </section>;
}

function Invitation() {
  const phone = /iPhone|iPod|Android.*Mobile|Windows Phone/i.test(navigator.userAgent) || navigator.userAgentData?.mobile;
  if (!phone) return <main className="desktop-message"><p>Зайдите пожалуйста с мобильного телефона</p></main>;
  return <main><Cover /><WeddingDate /><Venue /><Rsvp /></main>;
}

createRoot(document.getElementById('root')).render(<Invitation />);
