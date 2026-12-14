import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  Clock,
  CupSoda,
  Leaf,
  ListChecks,
  Package,
  ShieldCheck,
  Gift,
  Plus,
  Zap,
  Truck,
  LockKeyhole,
  Headphones,
  Sunrise,
  Sun,
  Sunset,
  Moon,
  Dumbbell,
} from "lucide-react";
import { asset, BASE_URL, type Produto } from "@/data/produtos";
import copy from "@/data/copy.json";
import { useHead } from "@/lib/head";
import { Footer } from "./vivka-ui";
import "./story.css";
import "./control.css";
import "./variants.css";

const formula = {
  control: [
    [
      "Cromo picolinato",
      "150 mcg",
      "O cromo é um mineral que auxilia no metabolismo de carboidratos, proteínas e gorduras.",
    ],
    [
      "L-Triptofano",
      "100 mg",
      "Aminoácido essencial: o corpo não produz e precisa receber de fora.",
    ],
    [
      "Gymnema",
      "100 mg",
      "Planta da tradição indiana, usada há séculos. Extrato de Gymnema sylvestre.",
    ],
    [
      "Saffron",
      "30 mg",
      "Extrato do açafrão-verdadeiro (Crocus sativus), uma das especiarias mais valorizadas do mundo.",
    ],
  ],
  night: [
    ["Melatonina", "250 mcg", "Substância que o próprio corpo produz."],
    [
      "Magnésio bisglicinato",
      "200 mg",
      "O magnésio auxilia no funcionamento muscular e neuromuscular. Aqui ele vem ligado à glicina (bisglicinato).",
    ],
    ["L-Theanina", "120 mg", "Aminoácido encontrado nas folhas do chá-verde."],
    [
      "Inositol",
      "1.000 mg",
      "Composto que existe naturalmente no organismo e na alimentação.",
    ],
  ],
  "energy-boost": [
    [
      "CREATINA",
      "Creatina monohidratada · 3.000 mg",
      "No músculo, parte da creatina vira fosfocreatina, a reserva usada pra repor energia em esforços breves e intensos, como uma série de musculação.",
    ],
    [
      "BETA-ALANINA E TAURINA",
      "Beta-alanina · 1.000 mg · Taurina · 1.000 mg",
      "A beta-alanina é usada pelo organismo pra formar carnosina, presente nos músculos. A taurina é um aminoácido presente naturalmente nos músculos e na alimentação.",
    ],
    [
      "TCM, MINERAIS E VITAMINA",
      "TCM · 1.000 mg · Magnésio dimalato · 200 mg · Zinco bisglicinato · 30 mg · Vitamina B6 · 20 mg",
      "TCM é o triglicerídeo de cadeia média, um tipo de gordura da alimentação que o organismo usa como fonte de energia. O magnésio participa do metabolismo energético e do funcionamento dos músculos. Zinco e B6 participam do metabolismo de proteínas.",
    ],
  ],
};
const reviews: {
  id: string;
  name: string;
  photo: string;
  print: string;
  video: string;
  authorized: boolean;
  gift: boolean;
}[] = [];
function NightRhythm() {
  return (
    <figure
      className="rhythm-chart"
      role="img"
      aria-label="Da manhã à tarde, corpo e cabeça estão ativos. À noite, o corpo está cansado e a cabeça continua ligada."
    >
      <div className="rhythm-hours" aria-hidden="true">
        <span>
          <Sunrise />
          Manhã
        </span>
        <span>
          <Sun />
          Tarde
        </span>
        <span>
          <Moon />
          Noite
        </span>
      </div>
      <svg viewBox="0 0 360 175" aria-hidden="true" fill="none">
        <path
          d="M120 0V166M240 0V166"
          stroke="#fff"
          strokeOpacity=".19"
          strokeDasharray="3 5"
        />
        <g strokeWidth="3.8" strokeLinecap="round">
          <path
            stroke="#ffc77d"
            d="M20 74 C55 73 61 31 104 33 S156 45 185 34 S219 20 251 35"
          />
          <path
            stroke="#9ad7ff"
            d="M20 89 C53 88 69 49 104 50 S148 55 164 60 C203 72 208 135 251 135"
          />
        </g>
        {[35, 135].map((y, i) => (
          <g key={y} fill={i ? "#9ad7ff" : "#ffc77d"}>
            <circle cx="251" cy={y} r="11" opacity=".17" />
            <circle cx="251" cy={y} r="5" />
            <text x="268" y={y - 1} fontSize="17" fontWeight="600">
              {i ? "Corpo" : "Cabeça"}
            </text>
            <text x="268" y={y + 17} fontSize="15">
              {i ? "cansado" : "ligada"}
            </text>
          </g>
        ))}
      </svg>
    </figure>
  );
}
function Study() {
  return (
    <div className="study">
      <svg viewBox="0 0 320 104" aria-label="ATP">
        <defs>
          <linearGradient id="fiber" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#f29674" />
            <stop offset=".5" stopColor="#bb4849" />
            <stop offset="1" stopColor="#691836" />
          </linearGradient>
        </defs>
        <text x="0" y="56" fill="currentColor">
          ATP
        </text>
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <path
              d={`M48 ${24 + i * 13} q90 -22 150 0 t120 0`}
              stroke="url(#fiber)"
              strokeLinecap="round"
              strokeWidth="11"
              fill="none"
            />
            <circle
              cx={65 + i * 52}
              cy={[20, 26, 44, 70, 86][i]}
              r="6"
              fill="#ffce76"
              style={{ animationDelay: i * 0.44 + "s" }}
            />
          </g>
        ))}
      </svg>
      <b>Mais creatina no músculo</b>
      <div className="bar">Início · 100</div>
      <div className="bar">28 dias · 120</div>
      <p>
        Em um estudo com 31 homens, 3 g de creatina por dia durante 28 dias
        elevaram em cerca de 20% a creatina total no músculo.
      </p>
      <small>
        Hultman et al., J Appl Physiol, 1996. Estudo do ingrediente creatina em
        uso diário, não do produto.
      </small>
    </div>
  );
}
export function Story({ p }: { p: Produto }) {
  const id = p.id,
    d = copy[id],
    night = id === "night",
    energy = id === "energy-boost",
    control = id === "control",
    pics = "/story/" + id + "/";
  const preview = import.meta.env.MODE === "review" || import.meta.env.DEV;
  useHead({
    title: "Vivka " + p.nome,
    description: d.intro,
    path: p.slug,
    noindex: preview,
    ogImage: p.image,
    ogType: "product",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Product",
      name: "Vivka " + p.nome,
      description: d.intro,
      image: BASE_URL + p.image,
      brand: { "@type": "Brand", name: "Vivka" },
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "BRL",
        lowPrice: p.precos[0].total.replace(".", "").replace(",", "."),
        offerCount: p.precos.length,
        url: BASE_URL + p.slug,
      },
    },
  });
  const couponCode = "VIVKAVIP5";
  const [unlocked, setUnlocked] = useState(() => {
    try {
      return sessionStorage.getItem("vivka-welcome") === couponCode;
    } catch {
      return false;
    }
  });
  const [dock, setDock] = useState(0);
  useEffect(() => {
    const hero = document.getElementById("opening")!,
      offer = document.getElementById("comprar")!;
    const check = () => {
      const r = offer.getBoundingClientRect();
      if (
        (document.querySelector(".closing")?.getBoundingClientRect().top ??
          Infinity) < innerHeight
      ) {
        setDock(0);
        return;
      }
      setDock(
        hero.getBoundingClientRect().bottom > 0
          ? 0
          : r.top >= innerHeight
            ? 1
            : r.bottom <= 0
              ? 2
              : 0,
      );
    };
    check();
    window.addEventListener("scroll", check);
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [id]);
  useEffect(() => {
    const clips = document.querySelectorAll<HTMLVideoElement>(
      ".control-film video",
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const clip = entry.target as HTMLVideoElement;
          if (entry.intersectionRatio >= 0.3) {
            if (clip.dataset.pending === "yes") {
              clip.dataset.pending = "no";
              clip.muted = true;
              clip.play().catch(() => {});
            }
          } else if (entry.intersectionRatio === 0) {
            if (!clip.paused || clip.currentTime === 0) {
              clip.dataset.pending = "yes";
              clip.pause();
            }
          }
        }
      },
      { threshold: [0, 0.3] },
    );
    clips.forEach((clip) => {
      clip.dataset.pending = "yes";
      clip.ontimeupdate = () =>
        clip.parentElement?.style.setProperty(
          "--played",
          String(clip.currentTime / clip.duration || 0),
        );
      observer.observe(clip);
    });
    return () => {
      observer.disconnect();
      clips.forEach((clip) => (clip.ontimeupdate = null));
    };
  }, [id]);
  const h = (i: number) => <h2>{d.titles[i]}</h2>;
  const cta = (
    <a className="action" href="#comprar">
      {d.cta}
      <ArrowRight size={18} />
    </a>
  );
  const photo = (n: number | string) => (
    <img
      loading={n === 0 ? "eager" : "lazy"}
      alt={
        energy
          ? ({
              "energy-fim-do-expediente":
                "Dois potes de suplementos, uma colher medidora e um copo de água na bancada",
              "energy-antes-de-sair":
                "Vivka Energy Boost ao lado de um copo com a bebida laranja na bancada",
              "energy-pausa-no-banco":
                "Atleta sorrindo após o treino com toalha no ombro e coqueteleira vazia ao lado no banco",
            }[String(n)] ?? "")
          : control && typeof n === "number"
            ? [
                "",
                "Chocolate na gaveta da mesa",
                "Uma medida de Control no copo com água",
                "Mistura com uma colher",
                "Copo de chocolate pronto",
                "Mulher em uma pausa no fim da tarde, com o copo vazio na mesa",
              ][n]
            : ""
      }
      src={asset(
        (id === "control"
          ? pics + (n === 1 ? "gaveta" : n === 5 ? "rotina7" : n)
          : pics + n) + ".webp",
      )}
    />
  );
  const video = (poster = 2) => (
    <video
      muted
      loop
      playsInline
      controls
      autoPlay
      preload="metadata"
      poster={asset(
        pics + (control ? "capa7" : energy ? "preparo-capa" : "2") + ".webp",
      )}
      src={asset(
        id === "control" ? pics + "preparo7.mp4" : pics + "preparo.mp4",
      )}
      aria-label={
        poster === 4
          ? "Veja o " + p.nome + " por dentro"
          : "Preparo do " + p.nome
      }
    />
  );
  const film = (poster: number) => (
    <div className="control-film">
      {video(poster)}
      <div className="film-progress" aria-hidden="true">
        <i />
      </div>
    </div>
  );
  const split = d.titles[1].indexOf(
    energy ? " E é" : night ? " A cabeça" : " E se",
  );
  const real = reviews.filter((x) => x.id === id && x.authorized);
  return (
    <>
      <main className={"story product-page " + id}>
        <div id="opening">
          <div className="strip">{d.strip}</div>
          <header>
            <Link to="/">
              <img src={asset("/brand/logo-azul.png")} alt="Vivka" />
            </Link>
            {cta}
          </header>
          <section className="pair hero">
            <figure>
              <img
                src={asset(
                  pics +
                    (control
                      ? "copo6.webp"
                      : night
                        ? "cabeceira-natural.webp"
                        : "energy-academia.webp"),
                )}
                fetchPriority="high"
                alt={
                  id === "control"
                    ? "Mão segurando o copo de chocolate ao lado do Vivka Control na mesa de trabalho"
                    : energy
                      ? "Vivka Energy Boost no banco de musculação e atleta com a bebida laranja entre séries"
                      : "Vivka " + p.nome
                }
              />
            </figure>
            <div>
              <strong>
                {energy ? <Dumbbell /> : night ? <Moon /> : <Sun />}
                {d.tag}
              </strong>
              <h1>
                <b>{d.titles[1].slice(0, split)}</b>{" "}
                <em>{d.titles[1].slice(split + 1)}</em>
              </h1>
              <p>{d.intro}</p>
              {cta}
              <small>{d.meta}</small>
            </div>
          </section>
          <div className="trust">
            {d.trust.split(" · ").map((x, i) => {
              const Icon = [ShieldCheck, LockKeyhole, Truck, Headphones][i];
              return (
                <span key={x}>
                  <Icon />
                  {x}
                </span>
              );
            })}
          </div>
        </div>
        <section
          id={control ? "gaveta" : night ? "relogio" : "serie"}
          className="pair recognition"
        >
          <div>
            {h(2)}
            {d.chips.map((x) => (
              <label key={x}>
                <input type="checkbox" />
                {x}
              </label>
            ))}
            <p>{d.close}</p>
          </div>
          <figure>
            {night ? (
              <picture>
                <source
                  media="(prefers-reduced-motion: reduce)"
                  srcSet={asset("/story/night1.webp")}
                />
                <img
                  loading="lazy"
                  src={asset("/story/clock.gif")}
                  alt="01:12, 02:40, 03:55"
                />
              </picture>
            ) : control ? (
              <picture>
                <source
                  media="(prefers-reduced-motion: reduce)"
                  srcSet={asset(pics + "gaveta-pausa7.webp")}
                />
                <img
                  loading="lazy"
                  className="loop-gaveta"
                  src={asset(pics + "gaveta7.gif")}
                  alt="Mão abrindo a gaveta da mesa e pegando um pedaço de chocolate"
                />
              </picture>
            ) : (
              <picture>
                <source
                  media="(prefers-reduced-motion: reduce)"
                  srcSet={asset(pics + "1.webp")}
                />
                <img
                  loading="lazy"
                  src={asset(pics + "serie.gif")}
                  alt="Barra voltando para o suporte na academia"
                />
              </picture>
            )}
          </figure>
        </section>
        <section
          id={night ? "dia-e-noite" : undefined}
          className={
            control
              ? "tint day"
              : night
                ? "pair tint night-rhythm"
                : "pair tint energy-before"
          }
        >
          <div>
            {h(3)}
            {control
              ? d.today
                  .split(/ (?=Aí a tarde|E o que pesa)/)
                  .map((x) => <p key={x}>{x}</p>)
              : d.today
                  .split(
                    / (?=Vem a conversa|No dia seguinte|As primeiras séries|Aí vem a prateleira)/,
                  )
                  .map((x) => <p key={x}>{x}</p>)}
            <blockquote>{d.note}</blockquote>
          </div>
          {energy ? (
            photo("energy-fim-do-expediente")
          ) : night ? (
            <NightRhythm />
          ) : (
            <div className="timeline">
              <span>
                <Sunrise />
                Manhã
              </span>
              <span>
                <Sun />
                Almoço
              </span>
              <b>
                <Clock />
                15h
              </b>
              <span>
                <Sunset />
                Noite
              </span>
            </div>
          )}
        </section>
        <section id={energy ? "ideia" : "preparo"} className="pair ink concept">
          <div>
            <strong>A IDEIA</strong>
            {h(4)}
            {control
              ? d.idea
                  .split(/ (?=O Control nasceu|Por isso ele)/)
                  .map((x) => <p key={x}>{x}</p>)
              : d.idea
                  .split(
                    / (?=O Night foi criado|São quatro ativos|Por isso o Energy|E, como a fórmula)/,
                  )
                  .map((x) => <p key={x}>{x}</p>)}
            {energy && <Study />}
            {energy && (
              <blockquote>
                A creatina auxilia no aumento do desempenho físico durante
                exercícios repetidos de curta duração e alta intensidade.
              </blockquote>
            )}
            {cta}
          </div>
          {!energy && film(3)}
        </section>
        <section>
          {h(5)}
          <p>{d.sub}</p>
          <div className="cards">
            {formula[id].map(([name, dose, info], i) =>
              energy ? (
                <div className="formula-group" key={name}>
                  {[<Zap />, <Dumbbell />, <Leaf />][i]}
                  <b>{name}</b>
                  {dose.split(/ · (?=[^0-9])/).map((item) => {
                    const [title, mg] = item.split(" · ");
                    return (
                      <div key={title}>
                        {title} · <strong>{mg}</strong>
                      </div>
                    );
                  })}
                  <p>{info}</p>
                </div>
              ) : (
                <details key={name}>
                  <summary>
                    {night && i === 3 ? (
                      <svg viewBox="-12 -15 144 121" aria-label="Inositol">
                        <g
                          fill="currentColor"
                          fontSize="10"
                          textAnchor="middle"
                        >
                          {[
                            [60, 0],
                            [114, 23],
                            [114, 74],
                            [60, 100],
                            [6, 74],
                            [6, 23],
                          ].map(([x, y]) => (
                            <text key={x + "-" + y} x={x} y={y}>
                              {x === 6 ? "HO" : "OH"}
                            </text>
                          ))}
                        </g>
                        <path
                          d="M60 16L88 32V60L60 76L32 60V32Z M60 16V3M88 32L104 23M88 60L104 69M60 76V89M32 60L16 69M32 32L16 23"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        />
                      </svg>
                    ) : (
                      photo("a" + (i + (night ? 4 : 0)))
                    )}
                    <b>{name}</b>
                    {dose}
                    <Plus />
                  </summary>
                  <p>{info}</p>
                </details>
              ),
            )}
          </div>
          {d.base && <p>{d.base}</p>}
          <details>
            <summary>
              {energy
                ? "Ver tabela completa e referências científicas"
                : "Ver tabela completa"}
            </summary>
            <table>
              <tbody>
                {p.composicao.map((x) => (
                  <tr key={x.nome}>
                    <th>{x.nome}</th>
                    <td>{x.qtd}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {energy &&
              p.ativosDestaque.map((x) => (
                <p key={x.nome}>
                  <a href={x.referencia}>{x.nome}</a> · {x.beneficio}
                </p>
              ))}
          </details>
        </section>
        <section className={"pair features " + (night ? "ink" : "tint")}>
          <div>
            {h(6)}
            {d.diff.map((x, i) => {
              const Icon = [Clock, CupSoda, Leaf, ListChecks, Package][i];
              return (
                <p className="line" key={x}>
                  <Icon />
                  <span>
                    <b>{x.slice(0, x.indexOf(".") + 1)}</b>
                    {x.slice(x.indexOf(".") + 1)}
                  </span>
                </p>
              );
            })}
            {cta}
          </div>
          <div>
            {id === "control" ? (
              <img
                className="control-pack"
                src={asset("/products/control-cutout.webp")}
                alt="Vivka Control 90 g"
                loading="lazy"
              />
            ) : night ? (
              <img
                className="night-feature"
                src={asset("/products/night-cutout.webp")}
                alt="Vivka Night"
              />
            ) : (
              <figure className="counter">{photo("energy-antes-de-sair")}</figure>
            )}
            {energy && (
              <table>
                <tbody>
                  <tr>
                    <th />
                    <th>Vivka Energy Boost</th>
                    <th>Pré-treinos com cafeína</th>
                  </tr>
                  <tr>
                    <th>Creatina</th>
                    <td>3 g em cada dose</td>
                    <td>Muitas vezes vendida à parte, em outro pote</td>
                  </tr>
                  <tr>
                    <th>Cafeína</th>
                    <td>Não tem</td>
                    <td>Costuma conter</td>
                  </tr>
                </tbody>
              </table>
            )}
          </div>
        </section>
        <section
          id={energy ? "preparo" : "passos"}
          className={energy ? "pair how" : undefined}
        >
          <div>
            {h(7)}
            <div className="steps">
              {d.steps.map((x, i) => (
                <div key={x}>
                  {!energy &&
                    photo(
                      control
                        ? ["etapa1", "etapa2", "passo3"][i]
                        : [2, 3, 4][i],
                    )}
                  <b>0{i + 1}</b>
                  <span>{x}</span>
                </div>
              ))}
            </div>
            <small>{d.small[0]}</small>
          </div>
          {energy && film(3)}
        </section>
        <section id="rotina" className="pair tint routine">
          {photo(energy ? "energy-pausa-no-banco" : 5)}
          <div>
            {h(8)}
            {control
              ? d.routine
                  .split(/ (?=Às três|No fim do dia)/)
                  .map((x) => <p key={x}>{x}</p>)
              : d.routine
                  .split(
                    / (?=Esse minuto|Você deita|Você não precisa|Um pote na bolsa)/,
                  )
                  .map((x) => <p key={x}>{x}</p>)}
            <small>{d.small[1]}</small>
          </div>
        </section>
        <section
          className={!real.length ? "audience for-you" : "pair audience"}
        >
          <div>
            {h(9)}
            {d.who.map((x) => (
              <p key={x} className="line">
                <Check />
                {x}
              </p>
            ))}
            <small>{d.small[2]}</small>
          </div>
          {real.length ? (
            <div className="reviews">
              {real.map((x) => (
                <article key={x.print}>
                  <img src={x.photo} alt={x.name} />
                  {x.name}
                  {x.gift && " · Produto recebido"}
                  <img src={x.print} alt="Avaliação" />
                  <video controls src={x.video} />
                </article>
              ))}
            </div>
          ) : null}
        </section>
        {!real.length && (
          <section id="por-dentro" className="inside">
            <h2>Veja o {p.nome} por dentro.</h2>
            {film(4)}
          </section>
        )}
        <section className="pair ink coupon">
          <div>
            <Gift />
            <strong>CUPOM DE BOAS-VINDAS</strong>
            {h(11)}
            <p>{d.coupon}</p>
          </div>
          <div aria-live="polite">
            {unlocked ? (
              <div className="coupon-result">
                <b>Cupom liberado</b>
                <code>{couponCode}</code>
                {cta}
              </div>
            ) : (
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  const field = event.currentTarget.elements.namedItem(
                    "phone",
                  ) as HTMLInputElement;
                  const digits = field.value
                    .replace(/\D/g, "")
                    .replace(/^55(?=\d{11}$)/, "");
                  if (!/^[1-9]{2}9\d{8}$/.test(digits)) {
                    field.setCustomValidity("Informe seu WhatsApp com DDD.");
                    field.reportValidity();
                    return;
                  }
                  event.currentTarget.reset();
                  try {
                    sessionStorage.setItem("vivka-welcome", couponCode);
                  } catch {}
                  setUnlocked(true);
                }}
              >
                <fieldset>
                  <input
                    aria-label="Nome"
                    placeholder="Nome"
                    autoComplete="given-name"
                    required
                    pattern=".*\S.*"
                    maxLength={90}
                  />
                  <input
                    aria-label="WhatsApp"
                    name="phone"
                    placeholder="WhatsApp"
                    required
                    type="tel"
                    autoComplete="tel"
                    maxLength={22}
                    onInput={(event) =>
                      event.currentTarget.setCustomValidity("")
                    }
                  />
                  <button type="submit" className="action">
                    Liberar meu cupom
                  </button>
                </fieldset>
              </form>
            )}
          </div>
        </section>
        <section id="comprar">
          {h(12)}
          <p>{d.kits}</p>
          <div className="offers">
            {[1, 2, 0].map((i) => {
              const k = p.precos[i];
              return (
                <article key={k.qtd}>
                  <strong>
                    {energy ? (i === 1 ? "RECOMENDADO" : "") : k.destaque}
                  </strong>
                  <img
                    loading="lazy"
                    src={asset("/products/" + id + "-" + k.qtd + ".webp")}
                    alt={k.label}
                  />
                  <b>
                    {k.label}
                    {!control && " · " + Number(k.qtd) * 30 + " doses"}
                  </b>
                  <h3>{k.parcela}</h3>ou R$ {k.total} à vista
                  <small>{i ? k.unidade : "R$ " + k.total}</small>
                  <b>{k.economia}</b>
                  <a
                    className="action"
                    href={unlocked ? k.link + "?coupon=" + couponCode : k.link}
                  >
                    Quero {k.label}
                  </a>
                </article>
              );
            })}
          </div>
          <p>Compra segura pelo checkout da Payt · Cartão em até 12x ou Pix</p>
          {d.combo && <Link to="/#dia-e-noite">{d.combo}</Link>}
        </section>
        <section className="tint assurance">
          <ShieldCheck size={42} />
          {h(13)}
          <p>{d.guarantee}</p>
          <Link to="/sac">Falar com o atendimento</Link>
        </section>
        <section>
          <h2>Perguntas frequentes</h2>
          {d.faq.map(([q, a]) => (
            <details key={q}>
              <summary>{q}?</summary>
              <p>{a}</p>
            </details>
          ))}
        </section>
        <section className="ink closing">
          {h(15)}
          <p>{d.last}</p>
          {cta}
          <small>{d.warning}</small>
        </section>
        {!!dock && (
          <aside>
            {dock === 2 && <small>A partir de {p.precos[0].parcela}</small>}
            {cta}
          </aside>
        )}
      </main>
      <Footer showEnergy />
    </>
  );
}
