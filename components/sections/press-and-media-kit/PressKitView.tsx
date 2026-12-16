"use client";

import Link from "next/link";
import { HeroFullWidthBanner } from "@/components/ui/HeroFullWidthBanner";
import HeroCounterBar from "@/components/ui/HeroCounterBar";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import ConsentCheckbox from "@/components/ui/ConsentCheckbox";
import { useState } from "react";
import { FaAsterisk, FaBalanceScale, FaBuilding, FaCalendarAlt, FaCheckCircle, FaChevronDown, FaClock, FaCommentDots, FaDownload, FaEnvelope, FaFlask, FaHeart, FaLink, FaNewspaper, FaPhoneAlt, FaQuoteLeft, FaUser } from "react-icons/fa";

const BIOS = [
  {
    tag: "One-line attribution",
    title: "Article quotes and bylines",
    text: "Dr. Mona Dahiya, Senior IVF Specialist & Founder of Little Angel IVF (Delhi-NCR)",
  },
  {
    tag: "Short bio",
    title: "Podcast intros and expert panels",
    text: "Dr. Mona Dahiya is a Gold Medallist IVF Specialist with over 25 years of experience in reproductive medicine. An alumna of Lady Hardinge Medical College and Maulana Azad Medical College with an IVF Fellowship from Singapore General Hospital, she is the Founder of Little Angel IVF across Noida, Ghaziabad, and Delhi.",
  },
  {
    tag: "Standard bio",
    title: "Feature articles and conference brochures",
    text: "Dr. Mona Dahiya is a globally recognized Fertility and IVF Super Specialist with more than 25 years of clinical and academic experience. She completed her MBBS from Lady Hardinge Medical College (LHMC), her MD and Residency at Maulana Azad Medical College (MAMC), and an advanced IVF Fellowship at Singapore General Hospital. As the Founder and Director of Little Angel IVF—with centers in Noida, Ghaziabad, and South Delhi—she has helped over 25,000 couples achieve parenthood. Her clinical focus includes recurrent IVF failure, social egg freezing, PCOS, male infertility, and personalized minimal-stimulation protocols.",
  },
];

const QUALIFICATIONS = [
  ["MBBS (Gold Medallist)", "Lady Hardinge Medical College (LHMC), Delhi University"],
  ["MD Obstetrics & Gynaecology (Gold Medallist)", "Maulana Azad Medical College (MAMC), Delhi University"],
  ["DNB (Obstetrics & Gynaecology)", "Diplomate of National Board"],
  ["Fellowship in Assisted Reproductive Technology", "Singapore General Hospital"],
];

const REGISTRATIONS = [
  ["DMC", "Delhi Medical Council", "DMC-7795"],
  ["MCI", "Medical Council of India", "MCI-09/6820"],
  ["UPMC", "Uttar Pradesh Medical Council", "UPMC-110541"],
];

const HOSPITALS = [
  ["exp-apollo.png", "Apollo Fertility"],
  ["exp-max.png", "Max Fertility"],
  ["exp-birla.png", "Birla Fertility & IVF"],
  ["exp-milann.png", "Milann"],
  ["exp-nova.png", "Nova IVF Fertility"],
  ["exp-mamc.png", "Maharaja Agrasen Medical College"],
  ["exp-pravi.png", "Pravi IVF & Fertility Centre"],
  ["exp-nayra.png", "Nayra Fertility & IVF Centre"],
  ["exp-echs.png", "ECHS Clinic"],
  ["exp-littleangel.png", "Little Angel IVF"],
];

const TOPICS = [
  { title: "Fertility preservation", text: "Social egg freezing, AMH testing, and age-related fertility planning in urban India.", icon: FaHeart },
  { title: "Complex IVF cases", text: "Recurrent implantation failure (RIF), low ovarian reserve, and personalized embryo transfer protocols.", icon: FaFlask },
  { title: "Women’s endocrine health", text: "PCOS, endometriosis, thyroid disorders, and preconception nutrition.", icon: FaAsterisk },
  { title: "Male infertility", text: "Lifestyle factors, DNA fragmentation, ICSI, and advanced sperm selection.", icon: FaUser },
  { title: "Policy and ethics", text: "India’s Assisted Reproductive Technology (ART) Act guidelines and patient safety standards.", icon: FaBalanceScale },
  { title: "Reproductive genetics and diagnostics", text: "Preimplantation genetic testing (PGT), recurrent pregnancy loss (RPL), and endometrial receptivity analysis (ERA).", icon: FaFlask },
];

const OUTLETS = [
  ["outlet-zee.png", "Zee News"],
  ["outlet-dna.png", "DNA India"],
  ["outlet-republic.png", "Republic World"],
  ["outlet-theprint.png", "ThePrint"],
  ["outlet-firstpost.png", "Firstpost"],
];

const ATTRIBUTION = "Dr. Mona Dahiya, Senior IVF Specialist & Founder of Little Angel IVF (Delhi-NCR)";

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1600);
      }}
      className="rounded-full bg-rose px-4 py-2 text-sm font-semibold text-white hover:bg-rose-dark"
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

const field = "mt-1 w-full rounded-xl border border-rose/25 bg-white py-2 pr-3 pl-10 text-sm text-ink outline-none focus:border-rose";
const NEEDS = [
  "Expert quote",
  "Interview (TV, digital or podcast)",
  "Medical article review",
  "Speaking or panel invitation",
  "Photos or brand assets",
];

type MediaFields = {
  name: string;
  outlet: string;
  need: string;
  deadline: string;
  email: string;
  message: string;
};

const emptyMedia: MediaFields = {
  name: "",
  outlet: "",
  need: NEEDS[0],
  deadline: "",
  email: "",
  message: "",
};

function mediaErrors(values: MediaFields) {
  const errors: Partial<Record<keyof MediaFields, string>> = {};
  if (values.name.trim().length < 2) errors.name = "Enter your name.";
  if (values.outlet.trim().length < 2) errors.outlet = "Enter your outlet or organisation.";
  if (!NEEDS.includes(values.need)) errors.need = "Choose what you need.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Enter a valid email address.";
  if (values.message.trim().length < 10) errors.message = "Describe the topic or question (at least 10 characters).";
  return errors;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <span className="mt-1 block text-xs font-semibold text-rose">{message}</span>;
}

function MediaEnquiryForm() {
  const [values, setValues] = useState(emptyMedia);
  const [errors, setErrors] = useState<Partial<Record<keyof MediaFields, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [agreed, setAgreed] = useState(true);
  const [formError, setFormError] = useState("");
  const [sentEmail, setSentEmail] = useState("");

  function update(key: keyof MediaFields, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  if (status === "sent") {
      return (
        <div className="flex min-h-[420px] flex-col items-center justify-center rounded-3xl border border-rose/40 bg-white p-8 text-center text-ink shadow-[0_10px_30px_rgba(232,62,116,0.08)]">
          <div className="flex w-full flex-col items-center justify-center rounded-[20px] bg-rose/5 p-8">
            <FaCheckCircle className="size-14 animate-bounce text-rose" />
            <h4 className="mt-4 text-[1.4rem] font-bold text-ink">Request Received!</h4>
            <p className="mt-2 text-[13.5px] text-ink/75">
              The Media Desk will reply shortly at {sentEmail}.
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="mt-4 text-xs font-semibold text-rose underline underline-offset-2"
            >
              Submit another request
            </button>
          </div>
        </div>
      );
    }

    return (
    <form
      className="rounded-3xl border border-rose/40 bg-white p-6 text-ink shadow-[0_10px_30px_rgba(232,62,116,0.08)]"
      noValidate
      onSubmit={async (event) => {
        event.preventDefault();
        const nextErrors = mediaErrors(values);
        setErrors(nextErrors);
        setFormError("");
        const consent = (event.currentTarget.elements.namedItem("consent") as HTMLInputElement | null)?.checked;
        if (!consent) {
          setFormError("Please agree to the Terms and Conditions and Privacy Policy.");
          return;
        }
        if (Object.keys(nextErrors).length > 0) return;
        setStatus("sending");
        try {
          const response = await fetch("/api/media-enquiry", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(values),
          });
          const payload = (await response.json().catch(() => null)) as { error?: string } | null;
          if (!response.ok) {
            setStatus("error");
            setFormError(payload?.error || "Could not send your enquiry. Please try again.");
            return;
          }
          setSentEmail(values.email.trim());
          setValues(emptyMedia);
          setStatus("sent");
        } catch {
          setStatus("error");
          setFormError("Could not send your enquiry. Please try again.");
        }
      }}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm font-semibold">Your name
          <span className="relative block">
            <FaUser className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-rose" aria-hidden />
            <input name="name" value={values.name} onChange={(event) => update("name", event.target.value)} className={field} />
          </span>
          <FieldError message={errors.name} />
        </label>
        <label className="text-sm font-semibold">Outlet or organisation
          <span className="relative block">
            <FaBuilding className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-rose" aria-hidden />
            <input name="outlet" value={values.outlet} onChange={(event) => update("outlet", event.target.value)} className={field} />
          </span>
          <FieldError message={errors.outlet} />
        </label>
        <label className="text-sm font-semibold sm:col-span-2">What do you need?
          <span className="relative block">
            <FaChevronDown className="pointer-events-none absolute top-1/2 right-3 size-3 -translate-y-1/2 text-rose" aria-hidden />
            <select name="need" value={values.need} onChange={(event) => update("need", event.target.value)} className={`${field} appearance-none`}>
              {NEEDS.map((item) => <option key={item}>{item}</option>)}
            </select>
          </span>
          <FieldError message={errors.need} />
        </label>
        <label className="text-sm font-semibold">Deadline
          <span className="relative block">
            <FaCalendarAlt className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-rose" aria-hidden />
            <input name="deadline" value={values.deadline} placeholder="e.g. today, 6 pm" onChange={(event) => update("deadline", event.target.value)} className={field} />
          </span>
        </label>
        <label className="text-sm font-semibold">Email
          <span className="relative block">
            <FaEnvelope className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-rose" aria-hidden />
            <input name="email" type="email" value={values.email} onChange={(event) => update("email", event.target.value)} className={field} />
          </span>
          <FieldError message={errors.email} />
        </label>
        <label className="text-sm font-semibold sm:col-span-2">Topic or question
          <span className="relative block">
            <FaCommentDots className="pointer-events-none absolute top-4 left-3 size-3.5 text-rose" aria-hidden />
            <textarea name="message" value={values.message} rows={4} onChange={(event) => update("message", event.target.value)} className={field} />
          </span>
          <FieldError message={errors.message} />
        </label>
      </div>
      <div className="mt-4">
        <ConsentCheckbox checked={agreed} onChange={setAgreed} />
      </div>
      <span className={`block ${agreed ? "" : "cursor-not-allowed"}`} title={agreed ? undefined : "Agree to the Privacy Policy to continue"}>
      <button type="submit" disabled={status === "sending" || !agreed} className="mt-4 w-full rounded-full bg-rose py-3 text-sm font-bold text-white hover:bg-rose-dark disabled:pointer-events-none disabled:opacity-70">
        {status === "sending" ? "Sending…" : "Send to Media Desk"}
      </button>
      </span>
      {formError ? <p className="mt-3 text-sm font-semibold text-rose">{formError}</p> : null}
    </form>
  );
}

export default function PressKitView() {

  return (
    <main className="bg-pink font-sans text-ink">
      <section className="relative flex flex-col justify-center overflow-hidden bg-white pb-6 text-ink sm:pb-8 lg:min-h-[520px] lg:pb-0">
        <HeroFullWidthBanner
          src="/images/press-kit/clinical-portrait.jpg"
          alt="Dr. Mona Dahiya, seated in a white coat with an orange scarf"
          objectPosition="82% 78%"
        />
        <div className="page-container relative z-10 w-full pt-4 sm:pt-5 lg:py-10">
          <div className="lg:mt-0 lg:max-w-[46rem] xl:max-w-[50rem] 2xl:max-w-[52rem]">
            <Reveal variant="slideLeft">
              <p className="text-[12px] font-bold tracking-[0.12em] text-rose uppercase sm:text-[13px]">
                Top infertility specialist in India
              </p>
              <h1 className="mt-2 whitespace-nowrap text-[clamp(0.95rem,4.1vw,2.55rem)] leading-none font-normal tracking-tight text-ink">
                Press &amp; Media Kit <span className="text-rose">Dr. Mona Dahiya</span>
              </h1>
              <p className="mt-5 max-w-2xl text-[13.5px] leading-relaxed text-ink/80 sm:mt-6.5 sm:text-[15px]">
                The official media resource page for Dr. Mona Dahiya, Senior IVF Specialist, Reproductive Medicine Expert, and Founder &amp; Director of Little Angel IVF. Health journalists, editors, and event organizers may use the approved biographies, credentials, and high-resolution photographs below for editorial coverage and expert attribution.
              </p>
            </Reveal>
            <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-6 sm:gap-3.5">
              <a href="#contact" className="inline-flex items-center justify-center rounded-full bg-rose px-6 py-2.5 text-[13.5px] font-bold text-white shadow-[0_8px_20px_rgba(232,62,116,0.28)] hover:bg-rose-dark sm:px-7 sm:py-3 sm:text-[14px]">Contact the Media Desk</a>
              <a href="#bios" className="inline-flex items-center justify-center rounded-full bg-blue px-6 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_8px_20px_rgba(0,71,202,0.28)] hover:bg-blue-dark sm:px-7 sm:py-3 sm:text-[14px]">Copy an approved bio</a>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2 sm:mt-6">
              {["Gold Medallist", "MBBS, LHMC", "MD, MAMC", "Fellowship, Singapore General Hospital"].map((chip) => (
                <li key={chip} className="rounded-full border border-rose/25 bg-white px-3 py-1 text-sm">{chip}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-[#fde2ec]/70 bg-white py-7 sm:py-9">
        <div className="page-container relative">
          <HeroCounterBar
            items={[
              { target: 25, suffix: "+", label: "Years of Experience" },
              { target: 25000, suffix: "+", label: "Happy Parents" },
              { target: 100, suffix: "+", label: "Publications" },
              { target: 50, suffix: "+", label: "Awards" },
            ]}
          />
        </div>
      </section>

      <nav className="bg-white" aria-label="On this page">
        <div className="page-container flex flex-wrap justify-center gap-2 py-4">
          {[
            ["#bios", "Approved bios"],
            ["#credentials", "Credentials"],
            ["#experience", "Experience"],
            ["#topics", "Interview topics"],
            ["#assets", "Photos and citation"],
            ["#more", "More on the website"],
            ["#contact", "Media inquiries"],
          ].map(([href, label]) => (
            <a key={href} href={href} className="rounded-full border border-rose/25 bg-pink px-3 py-1.5 text-sm font-semibold text-ink">{label}</a>
          ))}
        </div>
      </nav>

      <section id="bios" className="w-full bg-white py-14">
        <div className="page-container">
        <p className="text-sm font-bold text-rose">Approved biographies</p>
        <h2 className="mt-2 text-3xl sm:text-4xl">Copy and paste, no edits needed</h2>
        <p className="mt-3 max-w-3xl text-ink/70">Three lengths for different uses. Please use them as written so attribution stays accurate.</p>
        <Stagger className="mt-8 grid gap-4 lg:grid-cols-2">
          {BIOS.map((bio, index) => (
            <StaggerItem key={bio.tag} className={index === 0 ? "lg:col-span-2" : ""}>
            <article className={`flex h-full flex-col rounded-3xl border border-rose/20 bg-white p-6 ${index === 0 ? "border-t-4 border-t-rose" : ""}`}>
              <p className="text-xs font-bold tracking-wide text-rose uppercase">{bio.tag}</p>
              <h3 className="mt-1 text-xl">{bio.title}</h3>
              <p className={`mt-4 flex-1 rounded-2xl border border-rose/20 border-l-4 px-4 py-3 text-sm leading-7 text-ink/80 ${index % 2 === 0 ? "border-l-rose" : "border-l-navy"}`}>{bio.text}</p>
              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="text-xs text-ink/60">{bio.text.split(/\s+/).length} words</span>
                <CopyButton text={bio.text} />
              </div>
            </article>
            </StaggerItem>
          ))}
        </Stagger>
        </div>
      </section>

      <section id="credentials" className="bg-pink py-14">
        <div className="page-container">
          <p className="text-sm font-bold text-rose">Verified credentials</p>
          <h2 className="mt-2 text-3xl sm:text-4xl">Qualifications and registrations</h2>
          <p className="mt-3 max-w-3xl text-ink/70">Details journalists and medical editors can check before publishing.</p>
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border border-rose/20 border-t-4 border-t-navy bg-white p-6 text-ink">
              <p className="text-xs font-bold tracking-wide text-rose uppercase">Qualifications</p>
              <h3 className="mt-2 text-2xl">Training and academic record</h3>
              <ul className="mt-4 divide-y divide-rose/15">
                {QUALIFICATIONS.map(([title, detail]) => (
                  <li key={title} className="py-3">
                    <b className="block">{title}</b>
                    <span className="text-sm text-ink/70">{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl">Medical council registrations</h3>
              <ul className="mt-4 space-y-3">
                {REGISTRATIONS.map(([code, name, number], index) => (
                  <li key={code} className="flex items-center gap-4 rounded-2xl border border-rose/20 bg-white px-4 py-3">
                    <span className={`flex size-14 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${index % 2 === 0 ? "bg-navy" : "bg-rose"}`}>{code}</span>
                    <span>
                      <b className="block">{name}</b>
                      <b className={`block text-2xl ${index % 2 === 0 ? "text-navy" : "text-rose"}`}>{number}</b>
                      <small className="text-ink/60">Registration number</small>
                    </span>
                  </li>
                ))}
              </ul>
              <h3 className="mt-8 text-xl">Professional memberships</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {["FOGSI", "ISAR", "IFS", "AOGD", "IMA"].map((item) => (
                  <li key={item} className="rounded-full border border-rose/30 bg-white px-4 py-1.5 text-sm font-semibold">{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="w-full bg-white py-14 text-ink">
        <div className="page-container">
        <Reveal>
        <p className="text-sm font-bold text-rose">Experienced background</p>
        <h2 className="mt-2 text-3xl text-ink sm:text-4xl">Where Dr. Dahiya has practised</h2>
        </Reveal>
        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[260px_1fr]">
          <Reveal variant="slideLeft">
          <div className="rounded-3xl border border-rose/20 border-l-4 border-l-rose bg-pink p-6 text-ink">
            <p className="text-6xl font-semibold leading-none text-rose">10</p>
            <h3 className="mt-4 text-xl leading-snug">Senior IVF Consultant at leading IVF and fertility centres</h3>
            <p className="mt-3 text-sm leading-6 text-ink/75">Clinical experience across India’s leading fertility chains, IVF centres, a teaching medical college and ECHS clinics.</p>
          </div>
          </Reveal>
          <Stagger className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {HOSPITALS.map(([file, name]) => (
              <StaggerItem key={file}>
              <figure className="rounded-2xl border border-rose/15 bg-white px-3 py-4 text-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/images/press-kit/${file}`} alt={`${name} logo`} className="mx-auto h-14 w-full object-contain" />
                <figcaption className="mt-2 text-xs leading-4 font-semibold text-ink">{name}</figcaption>
              </figure>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
        </div>
      </section>

      <section id="topics" className="bg-white py-14">
        <div className="page-container">
          <p className="text-sm font-bold text-rose">Core commentary and interview topics</p>
          <h2 className="mt-2 text-3xl sm:text-4xl">What Dr. Dahiya can speak about</h2>
          <p className="mt-3 max-w-3xl text-ink/70">Available for rapid expert quotes, podcast, television and digital interviews, conference sessions, expert panels and medical article reviews. Please share the format and audience in your inquiry.</p>
          <Stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TOPICS.map(({ title, text, icon: Icon }, index) => (
              <StaggerItem key={title}>
              <article className={`h-full rounded-3xl border border-rose/15 border-t-4 bg-white p-5 ${index % 2 === 0 ? "border-t-rose" : "border-t-navy"}`}>
                <span className={`inline-flex size-11 items-center justify-center rounded-2xl text-white ${index % 2 === 0 ? "bg-rose" : "bg-navy"}`}>
                  <Icon aria-hidden />
                </span>
                <h3 className="mt-4 text-xl">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink/75">{text}</p>
              </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section id="assets" className="w-full bg-white py-14">
        <div className="page-container">
        <p className="text-sm font-bold text-rose">Downloadable press assets</p>
        <h2 className="mt-2 text-3xl sm:text-4xl">Photographs and citation guidelines</h2>
        <p className="mt-3 max-w-3xl text-ink/70">High-resolution images for editorial use.</p>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          <article className="rounded-3xl border border-rose/15 border-t-4 border-t-rose bg-white p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/press-kit/clinical-portrait.jpg" alt="Formal clinical portrait of Dr. Mona Dahiya" className="aspect-[4/5] w-full rounded-2xl object-cover" />
            <h3 className="mt-4 text-xl">Clinical portraits</h3>
            <p className="mt-1 text-sm text-ink/70">Formal portraits in a white coat.</p>
          </article>
          <article className="rounded-3xl border border-rose/15 border-t-4 border-t-navy bg-white p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/press-kit/editorial-headshot.jpg" alt="Editorial headshot of Dr. Mona Dahiya" className="aspect-[4/5] w-full rounded-2xl object-cover" />
            <h3 className="mt-4 text-xl">Editorial headshots</h3>
            <p className="mt-1 text-sm text-ink/70">Relaxed, magazine-style headshots.</p>
          </article>
          <article className="rounded-3xl border border-rose/15 border-t-4 border-t-rose bg-white p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/press-kit/banner-photo.jpg" alt="Banner photo of Dr. Mona Dahiya" className="aspect-[3/2] w-full rounded-2xl object-cover object-[70%_30%]" />
            <h3 className="mt-4 text-xl">Banner photos</h3>
            <p className="mt-1 text-sm text-ink/70">Wide horizontal photos for headers and event pages.</p>
          </article>
        </div>
        <a href="/downloads/dr-mona-dahiya-press-photos.zip" download className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-white hover:bg-navy-mid">
          <FaDownload aria-hidden />
          Download high-res portraits (ZIP)
        </a>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <article className="rounded-3xl border border-rose/30 border-t-4 border-t-navy bg-white p-6">
            <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-navy text-white"><FaLink aria-hidden /></span>
            <h3 className="mt-4 text-xl">How to link and cite</h3>
            <p className="mt-3 text-sm leading-6"><b>Expert commentary or medical review:</b> please link to <a className="font-semibold text-rose" href="https://drmonadahiya.com">drmonadahiya.com</a>.</p>
            <p className="mt-2 text-sm leading-6"><b>Clinic facilities or regional patient data:</b> please link to <a className="font-semibold text-rose" href="https://littleangelivf.com">littleangelivf.com</a>.</p>
          </article>
          <article className="rounded-3xl border border-rose/30 border-t-4 border-t-rose bg-white p-6">
            <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-rose text-white"><FaQuoteLeft aria-hidden /></span>
            <h3 className="mt-4 text-xl">Standard attribution</h3>
            <p className="mt-3 text-sm leading-6">{ATTRIBUTION}</p>
            <div className="mt-4"><CopyButton text={ATTRIBUTION} /></div>
          </article>
        </div>
        </div>
      </section>

      <section id="more" className="w-full bg-white py-14 text-ink">
        <div className="page-container">
          <p className="text-sm font-bold text-rose">More on drmonadahiya.com</p>
          <h2 className="mt-3 max-w-xl text-4xl leading-tight text-ink sm:text-5xl">Looking for more about Dr. Mona Dahiya?</h2>
          <div className="mt-8 grid items-stretch gap-4 lg:grid-cols-2">
            <article className="flex flex-col rounded-3xl border border-rose/30 border-t-4 border-t-navy bg-white p-6 text-ink">
              <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-navy text-white"><FaUser aria-hidden /></span>
              <h3 className="mt-4 text-xl">About Dr. Mona Dahiya</h3>
              <p className="mt-2 text-sm text-ink/70">The full profile of Dr. Mona Dahiya on the main website.</p>
              <div className="mt-5 flex items-center gap-3 rounded-2xl border border-rose/30 bg-pink px-4 py-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/press-kit/clinical-portrait.jpg" alt="" className="size-14 rounded-full border-[3px] border-navy object-cover" />
                <span>
                  <b className="block text-ink">Dr. Mona Dahiya</b>
                  <small className="text-ink/70">Senior IVF Specialist &amp; Founder of Little Angel IVF</small>
                </span>
              </div>
              <Link href="/about-mona-dahiya" className="mt-5 inline-flex w-fit rounded-full bg-navy px-4 py-2 text-sm font-bold text-white hover:bg-navy-mid">Open the About page</Link>
            </article>
            <article className="flex flex-col rounded-3xl border border-rose/30 border-t-4 border-t-rose bg-white p-6 text-ink">
              <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-rose text-white"><FaNewspaper aria-hidden /></span>
              <h3 className="mt-4 text-xl">News &amp; Media</h3>
              <p className="mt-2 text-sm text-ink/70">News and media features about Dr. Mona Dahiya on the main website.</p>
              <div className="mt-5 rounded-2xl border border-rose/30 bg-pink p-4">
              <p className="text-xs font-bold tracking-wide text-rose uppercase">Featured in</p>
              <ul className="mt-3 flex flex-wrap items-center gap-3">
                {OUTLETS.map(([file, name]) => (
                  <li key={file} className="flex h-12 items-center rounded-xl border border-rose/15 bg-pink px-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/images/press-kit/${file}`} alt={name} className="h-7 w-auto object-contain" />
                  </li>
                ))}
              </ul>
              </div>
              <Link href="/news-and-media" className="mt-5 inline-flex w-fit rounded-full bg-rose px-4 py-2 text-sm font-bold text-white hover:bg-rose-dark">Open News &amp; Media</Link>
            </article>
          </div>
        </div>
      </section>

      <section id="contact" className="w-full bg-pink py-14 text-ink">
        <div className="page-container grid gap-8 lg:grid-cols-2">
        <Reveal>
          <p className="text-sm font-bold text-rose">Media inquiries</p>
          <h2 className="mt-2 text-3xl text-ink sm:text-4xl">Working to your deadline</h2>
          <p className="mt-3 text-ink/75">Send quote requests, interview and speaking invitations, or medical fact-checks to the Media Desk. Please include your outlet, your deadline and the angle of the piece.</p>
          <ul className="mt-6 space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-rose text-white"><FaEnvelope /></span>
              <span><b className="block">Media &amp; Press Desk</b><span className="text-ink/75">info@drmonadahiya.com</span></span>
            </li>
            <li className="flex items-center gap-3">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-navy text-white"><FaPhoneAlt /></span>
              <span><b className="block">Urgent journalist deadline line (WhatsApp / call)</b><span className="text-ink/75">+91-8527077005</span></span>
            </li>
            <li className="flex items-center gap-3">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-rose-dark text-white"><FaClock /></span>
              <span><b className="block">Typical turnaround</b><span className="text-ink/75">Under 4 hours for quote requests and medical fact-checks</span></span>
            </li>
          </ul>
        </Reveal>
        <Reveal variant="slideRight"><MediaEnquiryForm /></Reveal>
        </div>
      </section>
    </main>
  );
}
