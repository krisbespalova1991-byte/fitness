import { pictures } from "@/components/Equipment";
import { OrangePlate } from "@/components/OrangePlate";
import { Reveal } from "@/components/Reveal";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { advantages, club, equipment, faq, services, whatsappLink } from "@/config/site";

const nav = [
  { href: "#services", label: "Услуги" },
  { href: "#equipment", label: "Тренажёры" },
  { href: "#why", label: "Почему мы" },
  { href: "#faq", label: "Вопросы" },
  { href: "#contacts", label: "Контакты" },
];

const section = "wrap py-20 md:py-32";

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 bg-ground/95">
        <div className="wrap flex h-[72px] items-center justify-between gap-6">
          <a href="#top" className="flex min-h-11 items-center font-display text-3xl font-extrabold">
            {club.name}
          </a>
          <nav aria-label="Разделы" className="hidden gap-8 lg:flex">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="py-3 text-base text-muted transition-colors hover:text-ink">
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-base font-medium transition-colors hover:border-accent"
          >
            WhatsApp
          </a>
        </div>
      </header>

      <main id="top">
        <section className="overflow-clip">
          <div className="wrap grid items-center gap-12 pt-10 md:min-h-[calc(100svh-72px)] md:grid-cols-[1fr_1.1fr] md:py-16">
            <div className="relative z-[1]">
              <h1 className="font-display text-[clamp(4rem,9vw,7.5rem)] leading-[0.88] font-extrabold">
                Сочный фитнес в Бийске
              </h1>
              <p className="mt-7 max-w-[30em] text-lg text-muted">
                В клубе «{club.name}» есть тренажёрный зал, групповые занятия и тренеры, которые помогут начать.
                Напишите нам, и мы подберём тренировки под вашу цель и график.
              </p>
              <WhatsAppButton className="mt-9 w-full sm:w-auto" />
            </div>
            <OrangePlate className="-mb-[38%] w-full max-md:mx-auto max-md:max-w-[440px] md:mb-0 md:w-[125%] md:max-w-none" />
          </div>
        </section>

        <section id="services" className="relative bg-ground">
          <div className={section}>
            <Reveal>
              <h2 className="title">Услуги и цены</h2>
              <p className="mt-5 max-w-[34em] text-muted">
                Одна карта открывает и тренажёрный зал, и групповые занятия. Для начала приходите на бесплатный визит.
              </p>
            </Reveal>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-16 lg:grid-cols-3 lg:gap-5">
              {services.map((s, i) => (
                <li key={s.title}>
                  <Reveal delay={(i % 3) * 90} className="h-full">
                    <article className="flex h-full flex-col rounded-3xl bg-surface p-7 md:p-8">
                      <h3 className="text-[22px] leading-tight font-semibold">{s.title}</h3>
                      <p className="mt-3 mb-9 text-base text-muted">{s.text}</p>
                      <p className="mt-auto flex flex-wrap items-baseline gap-x-2.5">
                        <span className="font-display text-[44px] leading-none font-extrabold whitespace-nowrap text-accent">
                          {s.price}
                        </span>
                        <span className="text-base text-muted">{s.unit}</span>
                      </p>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="equipment" className="wrap pb-20 md:pb-32">
          <Reveal>
            <h2 className="title">Тренажёры</h2>
            <p className="mt-5 max-w-[34em] text-muted">
              В клубе 67 тренажёров и рабочих станций. С техникой поможет тренер на бесплатной вводной тренировке.
            </p>
          </Reveal>
          <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-8 md:mt-16 lg:grid-cols-4">
            {equipment.map((item, i) => {
              const Picture = pictures[item.picture];
              return (
                <li key={item.title}>
                  <Reveal delay={i * 90}>
                    <Picture />
                    <div className="border-t border-line pt-5">
                      <h3 className="text-lg leading-tight font-semibold sm:text-[22px]">{item.title}</h3>
                      <p className="mt-2 text-base leading-normal text-muted">{item.text}</p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </section>

        <section id="why" className="bg-surface">
          <div className={`${section} grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20`}>
            <Reveal>
              <h2 className="title">Почему выбирают «{club.name}»</h2>
            </Reveal>
            <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2 md:gap-y-16">
              {advantages.map((a, i) => (
                <li key={a.title}>
                  <Reveal delay={(i % 2) * 90}>
                    <svg viewBox="0 0 48 28" className="h-7 w-12 text-accent" aria-hidden="true">
                      <path d="M2 2h44a22 22 0 0 1-44 0Z" fill="currentColor" />
                      <path d="M24 4v18M24 4 10 17M24 4l14 13" stroke="var(--color-surface)" strokeWidth="2.5" />
                    </svg>
                    <h3 className="mt-5 text-[22px] leading-tight font-semibold">{a.title}</h3>
                    <p className="mt-3 text-muted">{a.text}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="faq">
          <div className={`${section} grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20`}>
            <Reveal>
              <h2 className="title">Вопросы и ответы</h2>
            </Reveal>
            <Reveal>
              <div className="border-t border-line">
                {faq.map((item) => (
                  <details key={item.q} className="group border-b border-line">
                    <summary className="flex min-h-[76px] cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg leading-snug font-medium transition-colors hover:text-accent-soft">
                      {item.q}
                      <svg
                        viewBox="0 0 24 24"
                        className="size-6 shrink-0 text-accent transition-transform duration-300 group-open:rotate-45"
                        aria-hidden="true"
                      >
                        <path d="M12 4v16M4 12h16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                      </svg>
                    </summary>
                    <p className="max-w-[38em] pr-10 pb-7 text-muted">{item.a}</p>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section id="contacts" className="wrap pb-20 md:pb-32">
          <Reveal>
            <div className="grid gap-12 rounded-[32px] bg-accent p-7 py-12 text-ground sm:p-12 lg:grid-cols-2 lg:gap-20 lg:p-20">
              <div>
                <h2 className="title">Приходите на&nbsp;тренировку</h2>
                <p className="mt-5 max-w-[28em]">
                  Напишите, чем хотите заниматься и когда вам удобно. Менеджер согласует время первого визита.
                </p>
                <WhatsAppButton variant="dark" className="mt-9 w-full sm:w-auto">
                  <span>
                    WhatsApp <span className="whitespace-nowrap">{club.whatsappLabel}</span>
                  </span>
                </WhatsAppButton>
              </div>
              <dl className="space-y-9 lg:pt-3">
                <div>
                  <dt className="text-base">Адрес</dt>
                  <dd className="mt-1 text-2xl leading-snug font-semibold">{club.address}</dd>
                  <dd>
                    <a
                      href={club.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center underline underline-offset-4"
                    >
                      Открыть в 2ГИС
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-base">Часы работы</dt>
                  {club.hours.map((h) => (
                    <dd key={h.days} className="mt-2">
                      <span className="block text-2xl leading-snug font-semibold">{h.time}</span>
                      {h.days}
                    </dd>
                  ))}
                </div>
                <div>
                  <dt className="text-base">Телефон</dt>
                  <dd className="mt-1 text-2xl leading-snug font-semibold">
                    <a href={club.phoneHref} className="underline-offset-4 hover:underline">
                      <span className="whitespace-nowrap">{club.phone}</span>{" "}
                      <span className="whitespace-nowrap">{club.phoneExt}</span>
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="wrap flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-3xl font-extrabold">{club.name}</p>
            <p className="mt-1 text-base text-muted">Фитнес-клуб в Бийске</p>
          </div>
          <nav aria-label="Разделы внизу страницы" className="flex flex-wrap gap-x-7">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="py-2.5 text-base text-muted transition-colors hover:text-ink">
                {item.label}
              </a>
            ))}
          </nav>
          <p className="text-base text-muted">© 2026 {club.fullName}</p>
        </div>
      </footer>
    </>
  );
}
