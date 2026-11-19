import { Container, Eyebrow, H2 } from "@/components/ui/section";
import { PhoneFrame } from "@/components/ui/phone-frame";
import { Reveal } from "@/components/ui/reveal";

function WebCard() {
  const rows = [
    ["Sabon Gari mapping", "pending", "Pending"],
    ["Marina needs assessment", "attention", "Needs attention"],
    ["Gidan Igwe problem tree", "approved", "Approved"],
    ["March monthly report", "synced", "Draft ready"],
  ];
  return (
    <div aria-hidden="true" className="flex h-[479px] flex-col gap-3.5 rounded-2xl border border-line bg-white p-5 shadow-[0_30px_60px_-30px_rgb(33_41_92/0.35)]">
      <div className="flex gap-1.5">
        <i className="size-2.5 rounded-full bg-[#f1b3a9]" />
        <i className="size-2.5 rounded-full bg-gold/70" />
        <i className="size-2.5 rounded-full bg-[#9fd3b4]" />
      </div>
      <div className="font-bold text-navy">Sokoto–Zamfara WASH</div>
      <div className="grid grid-cols-2 gap-2.5">
        {[["48", "Communities mapped"], ["212", "Stakeholders"], ["31", "Activities on track"], ["6", "Awaiting review"]].map(([n, l]) => (
          <div key={l} className="rounded-xl bg-canvas p-3">
            <b className="block text-2xl text-navy">{n}</b>
            <span className="text-xs text-ink-2">{l}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-2 text-[13px]">
        {rows.map(([t, c, l]) => (
          <div key={t} className="flex items-center justify-between rounded-lg border border-line px-2.5 py-2">
            {t} <span className={`chip chip-${c}`}>{l}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const roles = [
  { title: "Field Workers", text: "Fill in tools on the phone, with or without signal. Big buttons, one question at a time, and a clear list of what's waiting to sync.", media: <PhoneFrame screen="fw-home" title="Field worker home screen" scale={0.62} /> },
  { title: "Supervisors", text: "Screen mobilizers, watch the team's queue, and approve or send back records before they reach a report.", media: <PhoneFrame screen="sup-team" title="Supervisor team screen" scale={0.62} /> },
  { title: "Programme Managers", text: "Plan on the web, follow progress community by community, and build donor reports from approved records.", media: <WebCard /> },
];

export function Roles() {
  return (
    <section id="roles" aria-labelledby="roles-h" className="py-24 sm:py-32">
      <Container>
        <Reveal>
          <Eyebrow>Who it&apos;s for</Eyebrow>
          <H2 id="roles-h">Built for the People Who Do the Work.</H2>
        </Reveal>
        <div className="mx-auto mt-16 grid max-w-[420px] gap-12 lg:max-w-none lg:grid-cols-3 lg:gap-10">
          {roles.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.1}>
              <div className="group">
                <div className="mb-7 flex justify-center transition-transform duration-500 group-hover:-translate-y-2">{r.media}</div>
                <h3 className="text-xl font-bold text-navy">{r.title}</h3>
                <p className="mt-2.5 text-ink-2">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
