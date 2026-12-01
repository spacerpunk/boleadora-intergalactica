import { useEffect, useState } from "react";
import { STUDIO } from "../config.js";
import {
  AUDIOLIBROS,
  CECI_DOCS,
  CECI_VIDEOS,
  CREDITOS,
  DISCOS,
  DOBLAJE,
  DRIVE_FOLDER,
  EQUIPO,
  LINKS_NICO,
  SCORES,
  SERVICIOS,
  TRAYECTORIA_MATIAS,
  TRAYECTORIA_NICO,
} from "../data/sonido.js";
import "../sonido.css";

const CREDITOS_VISIBLES = 10;
const MAIL = STUDIO.social.mail;

/** Asterisco de cuatro trazos, el isotipo del PDF. */
function Asterisco({ className = "" }) {
  return (
    <svg
      className={`snd-asterisco ${className}`}
      viewBox="-60 -60 120 120"
      aria-hidden="true"
    >
      {[-10, 35, 80, 125].map((angulo) => (
        <line key={angulo} x1="-56" x2="56" y1="0" y2="0" transform={`rotate(${angulo})`} />
      ))}
    </svg>
  );
}

function Externo({ href, children, ...props }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" {...props}>
      {children}
    </a>
  );
}

/** Una «hoja» del documento: etiqueta, título, contenido y folio. */
function Hoja({ id, etiqueta, titulo, bajada, meta, folio, children }) {
  return (
    <section className="snd-hoja" id={id} aria-labelledby={`${id}-titulo`}>
      <header className="snd-encabezado">
        <p className="snd-etiqueta">[ {etiqueta} ]</p>
        <Asterisco />
        <h2 id={`${id}-titulo`}>{titulo}</h2>
        {bajada && <p className="snd-bajada">{bajada}</p>}
        {meta && (
          <p className="snd-meta">
            {meta.map((linea) => (
              <span key={linea}>{linea}</span>
            ))}
          </p>
        )}
      </header>
      {children}
      <footer className="snd-folio">
        <span>RDM / DIVISIÓN SONIDO</span>
        <span>{folio}</span>
      </footer>
    </section>
  );
}

/** Miniatura que carga el reproductor recién al hacer clic. */
function Video({ clave, activo, onPlay, miniatura, src, titulo, tipo }) {
  return (
    <figure className="snd-video">
      <div className="snd-marco">
        {activo === clave ? (
          <iframe
            src={src}
            title={titulo}
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => onPlay(clave)} aria-label={`Reproducir ${titulo}`}>
            <img src={miniatura} alt="" loading="lazy" referrerPolicy="no-referrer" />
            <span className="snd-play" aria-hidden="true">▶</span>
          </button>
        )}
      </div>
      <figcaption>
        <strong>{titulo}</strong>
        {tipo && <span>{tipo}</span>}
      </figcaption>
    </figure>
  );
}

function Trayectoria({ items }) {
  return (
    <ul className="snd-lineas">
      {items.map((item) => (
        <li key={item.puesto}>
          <span>{item.puesto}</span>
          <span className="snd-mono">{item.periodo}</span>
        </li>
      ))}
    </ul>
  );
}

export default function DivisionSonido() {
  const [video, setVideo] = useState(null);
  const [score, setScore] = useState(SCORES[0]);
  // Cambiar la key recarga el reproductor de Bandcamp y corta su audio.
  const [recarga, setRecarga] = useState(0);
  const [todos, setTodos] = useState(false);

  useEffect(() => {
    const anterior = document.title;
    document.title = "RDM — División Sonido";
    return () => {
      document.title = anterior;
    };
  }, []);

  const reproducirVideo = (clave) => {
    setVideo(clave);
    setRecarga((n) => n + 1);
  };

  const elegirScore = (item) => {
    setVideo(null);
    setScore(item);
  };

  const creditos = todos ? CREDITOS : CREDITOS.slice(0, CREDITOS_VISIBLES);

  return (
    <div className="snd">
      <header className="snd-barra">
        <a className="snd-marca" href="#top">
          RUIDO DE MATE* — BUENOS AIRES
        </a>
        <nav aria-label="Secciones">
          <a href="#foley">Foley</a>
          <a href="#musica">Música</a>
          <a href="#dialogos">Diálogos</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <span className="snd-anio">2026 / RDM</span>
      </header>

      <main id="top">
        <section className="snd-portada">
          <Asterisco className="snd-asterisco-portada" />
          <h1>
            RDM<span className="snd-oculto"> — División Sonido</span>
          </h1>
          <p className="snd-parentesis">(ruido de mate)</p>
          <p className="snd-sello">[ DIVISIÓN SONIDO ]</p>
          <a className="snd-bajar" href="#sonido">
            Música / Diseño sonoro / Foley ↓
          </a>
        </section>

        <Hoja
          id="sonido"
          etiqueta="PORTFOLIO"
          titulo="Sonido."
          bajada="Música, diseño sonoro y Foley."
          meta={["CINE / SERIES / PUBLICIDAD / VIDEOJUEGOS", "DOBLAJE / AUDIOLIBROS"]}
          folio="SERVICIOS / 01"
        >
          <table className="snd-tabla snd-tabla-servicios">
            <thead>
              <tr>
                <th scope="col">Etapa</th>
                <th scope="col">A cargo</th>
              </tr>
            </thead>
            <tbody>
              {SERVICIOS.map((s) => (
                <tr key={s.etapa}>
                  <td>{s.etapa}</td>
                  <td>{s.equipo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Hoja>

        <Hoja id="equipo" etiqueta="QUIÉNES SOMOS" titulo="Equipo." folio="EQUIPO / 02">
          <ol className="snd-equipo">
            {EQUIPO.map((p, i) => (
              <li key={p.nombre}>
                <span className="snd-numero">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>
                    <a href={`#${p.anchor}`}>{p.nombre}</a>
                  </h3>
                  <p>{p.rol}</p>
                  <Externo className="snd-url" href={p.url}>
                    {p.url}
                  </Externo>
                </div>
              </li>
            ))}
          </ol>
        </Hoja>

        <Hoja
          id="foley"
          etiqueta="01 / FOLEY Y DISEÑO SONORO"
          titulo="Cecilia Fagoaga"
          bajada="Foley para cine y series."
          meta={["GRABACIÓN / EDICIÓN / MEZCLA DE FOLEY", "PRO TOOLS / REAPER"]}
          folio="FOLEY / 03"
        >
          <p className="snd-texto">
            Diseñadora de Imagen y Sonido (UBA). Trabaja en postproducción de sonido para cine
            y series: graba y edita Foley y diseña sonido para documentales web. Además da
            clases de Sonido 1 en FADU.
          </p>

          <h3 className="snd-subtitulo">Muestras.</h3>
          <div className="snd-grilla">
            {CECI_VIDEOS.map((v) => (
              <Video
                key={v.id}
                clave={v.id}
                activo={video}
                onPlay={reproducirVideo}
                titulo={v.titulo}
                tipo={v.tipo}
                miniatura={`https://drive.google.com/thumbnail?id=${v.id}&sz=w800`}
                src={`https://drive.google.com/file/d/${v.id}/preview`}
              />
            ))}
          </div>
          <p className="snd-enlaces">
            <Externo href={DRIVE_FOLDER}>Carpeta completa en Drive ↗</Externo>
          </p>

          <h3 className="snd-subtitulo">Documentales web.</h3>
          <div className="snd-grilla snd-grilla-tres">
            {CECI_DOCS.map((d) => (
              <Video
                key={d.id}
                clave={d.id}
                activo={video}
                onPlay={reproducirVideo}
                titulo={d.titulo}
                tipo="Diseño de sonido"
                miniatura={`https://i.ytimg.com/vi/${d.id}/hqdefault.jpg`}
                src={`https://www.youtube-nocookie.com/embed/${d.id}?autoplay=1`}
              />
            ))}
          </div>

          <h3 className="snd-subtitulo">Filmografía.</h3>
          <table className="snd-tabla snd-tabla-creditos" id="creditos">
            <thead>
              <tr>
                <th scope="col">Título</th>
                <th scope="col">Rol</th>
                <th scope="col">Año</th>
              </tr>
            </thead>
            <tbody>
              {creditos.map((c) => (
                <tr key={c.id}>
                  <td>
                    <Externo href={`https://www.imdb.com/title/${c.id}/`}>{c.titulo}</Externo>
                    {c.nota && <small>{c.nota}</small>}
                  </td>
                  <td>{c.rol}</td>
                  <td>{c.anio}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <button
            type="button"
            className="snd-boton"
            aria-expanded={todos}
            aria-controls="creditos"
            onClick={() => setTodos((v) => !v)}
          >
            {todos ? "[ ver menos ]" : `[ ver los ${CREDITOS.length} créditos ]`}
          </button>

          <div className="snd-total">
            <p className="snd-etiqueta">[ CRÉDITOS EN IMDb ]</p>
            <p className="snd-cifra">{CREDITOS.length}</p>
            <p>
              En cine, series y cortos, 2023–2026.{" "}
              <Externo href={EQUIPO[0].url}>Ver perfil ↗</Externo>
            </p>
          </div>
        </Hoja>

        <Hoja
          id="musica"
          etiqueta="02 / MÚSICA Y MEZCLA"
          titulo="Nicolás Requena"
          bajada="Música original, diseño sonoro y mezcla."
          meta={["COMPOSITOR / INGENIERO DE AUDIO / SPACERPUNK", "PRO TOOLS / CUBASE / NUENDO / ABLETON"]}
          folio="MÚSICA / 04"
        >
          <p className="snd-texto">
            Productor musical, compositor e ingeniero de audio. En Tungsteno Films estuvo a
            cargo de la postproducción de audio, desde la grabación de diálogos y sonidos en
            rodaje hasta la edición y la mezcla final. Hizo diseño de sonido, música original
            y mezcla 5.1 en films como La Grieta, Abismo y ¡NO! (Festival Internacional de
            Mar del Plata).
          </p>

          <h3 className="snd-subtitulo">Música para imagen.</h3>
          <div className="snd-reproductor">
            <iframe
              key={`${score.bandcamp}-${recarga}`}
              title={`Reproductor de Bandcamp: ${score.titulo}`}
              src={`https://bandcamp.com/EmbeddedPlayer/album=${score.bandcamp}/size=large/bgcol=ffffff/linkcol=00649a/artwork=small/transparent=true/`}
              loading="lazy"
              seamless
            />
            <Externo className="snd-url" href={score.url}>
              {score.titulo} en Bandcamp ↗
            </Externo>
          </div>
          <ul className="snd-discos">
            {SCORES.map((s) => (
              <li key={s.bandcamp}>
                <button
                  type="button"
                  aria-pressed={score.bandcamp === s.bandcamp}
                  onClick={() => elegirScore(s)}
                >
                  <img src={s.art} alt="" loading="lazy" width="350" height="350" />
                  <strong>{s.titulo}</strong>
                  <span>
                    {s.tipo} / {s.anio}
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <h3 className="snd-subtitulo">Discografía.</h3>
          <ul className="snd-lineas">
            {DISCOS.map((d) => (
              <li key={d.titulo}>
                <Externo href={d.url}>{d.titulo}</Externo>
                <span className="snd-mono">{d.anio}</span>
              </li>
            ))}
          </ul>

          <h3 className="snd-subtitulo">Trayectoria en audio.</h3>
          <Trayectoria items={TRAYECTORIA_NICO} />
          <p className="snd-enlaces">
            {LINKS_NICO.map((l) => (
              <Externo key={l.url} href={l.url}>
                {l.label} ↗
              </Externo>
            ))}
          </p>
        </Hoja>

        <Hoja
          id="dialogos"
          etiqueta="03 / DIÁLOGOS Y DOBLAJE"
          titulo="Matías Crochi"
          bajada="Diálogos, doblaje y audiolibros."
          meta={["EDICIÓN DE DIÁLOGO / GRABACIÓN / MEZCLA", "PRO TOOLS / AUDITION"]}
          folio="DIÁLOGOS / 05"
        >
          <h3 className="snd-subtitulo">Doblaje.</h3>
          <p className="snd-texto">
            Edición de diálogo, mezcla y grabación para doblaje. Algunos de los títulos en los
            que participó:
          </p>
          <img
            className="snd-collage"
            src={DOBLAJE.collage}
            alt="Afiches de los títulos doblados que se listan a continuación"
            width="1920"
            height="1080"
            loading="lazy"
          />
          <ul className="snd-titulos">
            {DOBLAJE.titulos.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className="snd-marco snd-muestra">
            <iframe
              key={recarga}
              src={DOBLAJE.video}
              title="Muestra de doblaje de Matías Crochi"
              allow="fullscreen"
              allowFullScreen
              loading="lazy"
            />
          </div>
          <p className="snd-enlaces">
            <Externo href={DOBLAJE.url}>Doblaje en su portfolio ↗</Externo>
          </p>

          <h3 className="snd-subtitulo">Audiolibros.</h3>
          <p className="snd-texto">
            Edición y mezcla de audiolibros para Penguin Random House.
          </p>
          <ul className="snd-libros">
            {AUDIOLIBROS.map((l) => (
              <li key={l.url}>
                <Externo href={l.url}>
                  <img src={l.img} alt="" loading="lazy" />
                  <span>{l.titulo}</span>
                </Externo>
              </li>
            ))}
          </ul>

          <h3 className="snd-subtitulo">Trayectoria en audio.</h3>
          <Trayectoria items={TRAYECTORIA_MATIAS} />
          <p className="snd-enlaces">
            <Externo href={EQUIPO[2].url}>matiascrochi.myportfolio.com ↗</Externo>
          </p>
        </Hoja>

        <Hoja
          id="contacto"
          etiqueta="CONTACTO"
          titulo="Hablemos."
          bajada="Contanos qué tiene que sonar."
          folio="CONTACTO / 06"
        >
          <a className="snd-mail" href={`${MAIL}?subject=Consulta%20de%20sonido`}>
            {MAIL.replace("mailto:", "")}
          </a>
        </Hoja>
      </main>
    </div>
  );
}
