import { MapPin, Clock3, Phone } from "lucide-react";
import Link from "next/link";
import * as Info from "@/app/config/constants/info";

const mapQuery = encodeURIComponent("Madhav Multispeciality Hospital, Om Heights, Haji Bapu Road, Govindnagar, Malad East, Mumbai 400097");

export default function Locations() {
  return (
    <section id="locations" className="scroll-reveal bg-cloud py-20 text-ink sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="mb-9 max-w-xl"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-soft">Clinic information</p><h2 className="mt-4 font-serif text-4xl font-medium leading-tight tracking-tight sm:text-5xl">Psychiatric consultations in Malad East, Mumbai</h2><p className="mt-5 leading-7 text-body">In-person appointments are at Madhav Multispeciality Hospital in Malad East. People from nearby Kandivali, Goregaon and Borivali can request an appointment; online consultations are also available by arrangement.</p></div>
        <div className="grid overflow-hidden rounded-3xl bg-porcelain text-ink shadow-2xl shadow-black/10 lg:grid-cols-[0.78fr_1.22fr]">
          <div className="p-7 sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-soft">Malad East · Mumbai</p><h3 className="mt-3 font-serif text-2xl font-medium sm:text-3xl">Madhav Multispeciality Hospital</h3>
            <address className="mt-4 flex gap-3 not-italic text-sm leading-7 text-body"><MapPin className="mt-1 h-4 w-4 shrink-0 text-ink-soft" /><span>{Info.ADDRESS}</span></address>
            <p className="mt-5 flex gap-3 text-sm leading-6 text-body"><Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-ink-soft" /><span><strong className="text-ink">Hours</strong><br />{Info.HOURS}<br />Appointments by prior booking.</span></p>
            <a href={Info.PHONE_LINK} className="mt-5 flex items-center gap-3 text-sm font-medium text-ink-soft"><Phone aria-hidden="true" className="h-4 w-4" />{Info.PHONE}</a>
            <Link href="/contact" className="mt-5 inline-flex text-sm font-semibold text-ink-soft underline decoration-line-strong underline-offset-4 hover:text-ink">Full address, hours and contact details</Link>
            <a className="mt-7 inline-flex items-center justify-center rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-soft" href={Info.GOOGLE_MAPS} target="_blank" rel="noopener noreferrer">Open directions <span aria-hidden="true" className="ml-2">↗</span></a>
          </div>
          <div className="min-h-[340px] bg-cloud sm:min-h-[420px]"><iframe title="Map to Madhav Multispeciality Hospital in Malad East, Mumbai" src={"https://www.google.com/maps?q=" + mapQuery + "&output=embed"} width="100%" height="100%" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="min-h-[340px] w-full border-0 sm:min-h-[420px]" /></div>
        </div>
      </div>
    </section>
  );
}
