import { Mail, MapPin, Phone } from "lucide-react";

import { CONTACT, HOURS, SOCIALS } from "../data/content.js";

export default function Footer() {
  return (
    <footer id="contacto" className="k-foot pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="k-foot__grid">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="k-display text-3xl text-white">KRONOS</span>
              <span className="k-tick" />
              <span className="k-mono k-micro text-ash">STRENGTH</span>
            </div>
            <p className="mt-6 text-sm leading-relaxed max-w-sm text-smoke">
              Entrenamiento de fuerza, combate y motor. Programación escrita, coaching directo y
              un piso que abre antes que el sol.
            </p>
            <a href="#membresias" className="k-btn mt-8">
              Reservar prueba
            </a>
          </div>

          <div>
            <p className="k-eyebrow mb-5">Contacto</p>
            <ul className="list-none p-0 m-0 flex flex-col gap-3 text-sm text-dust">
              <li className="flex gap-3">
                <MapPin className="text-ash shrink-0 mt-1" size={13} aria-hidden="true" />
                <span>
                  {CONTACT.street}
                  <br />
                  {CONTACT.city}
                </span>
              </li>
              <li className="flex gap-3 items-center pt-1">
                <Phone className="text-ash shrink-0" size={13} aria-hidden="true" />
                <a href={CONTACT.phoneHref} className="k-mono text-xs no-underline text-dust">
                  {CONTACT.phone}
                </a>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="text-ash shrink-0" size={13} aria-hidden="true" />
                <a href={CONTACT.emailHref} className="k-mono text-xs no-underline text-dust">
                  {CONTACT.email}
                </a>
              </li>
            </ul>

            <div className="flex gap-5 mt-6">
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} className="k-navlink">
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="k-eyebrow mb-5">Horarios del piso</p>
            <div className="k-hours">
              {HOURS.map(([day, range]) => (
                <div key={day} className="k-hours__row">
                  <span className="text-sm text-smoke">{day}</span>
                  <span className="k-mono text-xs text-white">{range}</span>
                </div>
              ))}
            </div>
            <p className="k-mono k-micro mt-4 text-ash">Última entrada 60 min antes del cierre.</p>
          </div>
        </div>

        <div className="k-rule mt-14 mb-6" />
        <div className="flex flex-col sm:flex-row justify-between gap-4">
          <p className="k-mono k-micro text-ash">© {new Date().getFullYear()} KRONOS STRENGTH</p>
          <p className="k-mono k-micro text-ash">TIME UNDER TENSION</p>
        </div>
      </div>
    </footer>
  );
}
