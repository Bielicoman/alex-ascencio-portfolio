import { createRoot } from "react-dom/client";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./curriculo.css";
import { MARK_PATH } from "../brand";
import { PROJECTS } from "../projects";
import { THUMB_DIR, THUMB_IDS } from "../thumbs";

// Currículo digital: mesma identidade do site; @media print gera o PDF A4.
import { PDF, CONTACT, EXP, METHOD, TOOLS, SKILLS, EDU, CLIENTS } from "../profile";

const ORDER = ["Clipes", "Filmes", "Documentário", "Reportagem", "Institucional", "Motion design", "Reality Show", "Bastidores"];
const groups = [...new Set([...ORDER, ...PROJECTS.map((p) => p.cat)])]
  .map((category) => [category, PROJECTS.filter((p) => p.cat === category)])
  .filter(([, projects]) => projects.length);
const thumb = (p) => THUMB_IDS.has(p.id) ? `${THUMB_DIR}/${p.id}.webp` : p.thumb || p.img;
const overrides = {
  6: ["O Oráculo"], 7: ["O Nome (Reunion 45 Anos)", "Prisma Brasil"], 8: ["Making of: O Melhor de Mim"], 14: ["O Peso das Palavras"],
  15: ["Making of: Cicatrizes", "Califórnia Dreams"], 16: ["Cicatrizes", "Califórnia Dreams"], 18: ["Bárbara"], 26: ["Dia Mundial dos Desbravadores", "União Noroeste Brasileira"],
  38: ["Portal de Visitação", "Associação Sul de Rondônia"],
};
function credit(p) {
  if (overrides[p.id]) return overrides[p.id];
  const [name, ...rest] = p.title.split(/\s*[|—]\s*/);
  return [name, rest.join(" · ")];
}
function ProjectCard({ p }) {
  const [title, by] = credit(p);
  const href = p.url ? p.url.replace("/embed/", "/watch?v=") + (p.start ? `&t=${p.start}s` : "") : (p.video ? `https://alex-ascencio-portfolio.vercel.app${p.video}` : "https://alex-ascencio-portfolio.vercel.app/#arquivo");
  return <a className="cv-card" href={href} target="_blank" rel="noreferrer">
    <span className="cv-thumb"><img src={thumb(p)} alt="" /><i>{p.q}</i></span>
    <span className="cv-card-t"><b>{title}</b><small>{[by, p.id === 40 || p.id === 41 ? "Edição" : "", p.date.slice(0, 4)].filter(Boolean).join(" · ")}</small></span>
  </a>;
}

function Mark({ className }) { return <svg className={className} viewBox="0 0 262 151" aria-hidden="true"><path d={MARK_PATH} fill="currentColor" /></svg>; }
function H({ n, children }) { return <h2 className="cv-h"><b>{n}</b>{children}</h2>; }

function Curriculo() {
  return (
    <>
      <nav className="cv-bar">
        <a href="/" className="cv-back"><span>←</span> Portfólio</a>
        <div className="cv-actions">
          <button onClick={() => window.print()}>Imprimir</button>
          <a className="cv-dl" href={PDF} download>Baixar PDF <span>↓</span></a>
        </div>
      </nav>
      <main className="cv">
        {/* ── página 1 ── */}
        <section className="cv-page">
          <aside className="cv-side">
            <div className="cv-photo"><span className="cv-glow" /><img src="/media/cv/img/foto.jpg" alt="Alex Ascencio" /></div>
            <h1>Alex Ascencio</h1>
            <p className="cv-role">Editor de vídeo · Filmmaker</p>
            <div className="cv-block">
              <H n="01">Contato</H>
              <dl className="cv-contact">
                {CONTACT.map(([k, v, href]) => <div key={k}><dt>{k}</dt><dd>{href ? <a href={href} target="_blank" rel="noreferrer">{v}</a> : v}</dd></div>)}
              </dl>
            </div>
            <div className="cv-block">
              <H n="02">Ferramentas</H>
              <dl className="cv-tools">{TOOLS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            </div>
            <div className="cv-block">
              <H n="03">Idiomas</H>
              <p className="cv-lang">Português — nativo<br />Espanhol — intermediário</p>
            </div>
            <Mark className="cv-watermark" />
          </aside>
          <div className="cv-main">
            <p className="cv-kicker">Transformando ideias em <em>cinema.</em></p>
            <p className="cv-lead">Editor de vídeo e filmmaker há mais de 5 anos, entre videoclipes, documentários, cinema, turnês internacionais e transmissões ao vivo. Trabalhos exibidos em redes nacionais (Novo Tempo, Feliz7Play) e na turnê internacional do Prisma Brasil. Corto pela cena, não pela fala; uso IA generativa como ferramenta de produção — se não passa como filmado, não entra.</p>
            <div className="cv-block">
              <H n="04">Experiência</H>
              <ol className="cv-exp">
                {EXP.map(([r, org, y, d, now]) => (
                  <li key={r} className={now ? "now" : ""}>
                    <div className="cv-exp-top"><b>{r}</b><span className="cv-y">{now && <i className="rec" />}{y}</span></div>
                    <span className="cv-org">{org}</span>
                    <p>{d}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="cv-block">
              <H n="05">Competências</H>
              <div className="cv-chips">{SKILLS.map((s) => <span key={s}>{s}</span>)}</div>
            </div>
          </div>
        </section>
        {/* ── acervo e demais informações ── */}
        <section className="cv-page cv-page-2">
          <div className="cv-cols">
            <div className="cv-block">
              <H n="06">Formação</H>
              <ol className="cv-edu">{EDU.map(([t, o, y]) => <li key={t}><div><b>{t}</b><span>{o}</span></div><span className="cv-y">{y}</span></li>)}</ol>
            </div>
            <div className="cv-block">
              <H n="07">Clientes & parceiros</H>
              <div className="cv-clients">{CLIENTS.map((c) => <span key={c}>{c}</span>)}</div>
            </div>
          </div>
          <div className="cv-block">
            <H n="08">Como eu trabalho</H>
            <div className="cv-method">{METHOD.map(([t, d], i) => <div key={t}><span>0{i + 1}</span><b>{t}</b><p>{d}</p></div>)}</div>
          </div>
          <div className="cv-block cv-catalog">
            <H n="09">Projetos por categoria</H>
            {groups.map(([category, projects]) => <section className="cv-group" key={category}>
              <h3>{category} <span>{projects.length}</span></h3>
              <div className="cv-proj">{projects.map((p) => <ProjectCard key={p.id} p={p} />)}</div>
            </section>)}
          </div>
          <footer className="cv-foot">
            <Mark className="cv-foot-mark" />
            <span>Portfólio completo, vídeos e contato: <b>alex-ascencio-portfolio.vercel.app</b></span>
          </footer>
        </section>
      </main>
    </>
  );
}

createRoot(document.getElementById("root")).render(<Curriculo />);
