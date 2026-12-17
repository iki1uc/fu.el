import { useMemo, useState } from "react";
import { Archive, Check, Download, Folder, Fuel, PackageOpen } from "lucide-react";
import "./index.css";

/* Die 21 Ordner aus D:\729°\ (Screenshot, rechte Seite) */
const FOLDERS = [
  "000+Root+Konstellation+Add (1).tar",
  "000+Root+Konstellation+Refinal.tar",
  "Aufs+Ganze+Rawator+Wurzel.tar",
  "Call+Ja+Hand.tar",
  "Dach+Konstelleria+Ai.tar",
  "Ganzer+Koerper+Ni+Himmelsrichtungen (1).tar",
  "Htmliiert+Gegen+Zeuge+2u (1).tar",
  "Karussell+Rest.tar",
  "Konstellation+Zeugnis+Netz+Welt.tar",
  "Minister+Mittmann+Sagt+Nur.tar",
  "Nc+Os+Anker+Co.tar",
  "Nc+Os+Dashboard+1ns.tar",
  "Nc+Os+Edit+Verbund.tar",
  "Nc+Os+Scanner+Widget.tar",
  "Nc+Sc+Command+D9.tar",
  "Odo+V0+Datei+Werkbank.tar",
  "Ppc+Toolator+Admin+Puppetmaster.tar",
  "Rawator+81+Hologramm+Anime (1).tar",
  "Uime+Raster.tar",
  "Verknupfungs+Karte+Werke+Zahlen.tar",
  "Zu+729+Nc+Sc (2).tar",
];

const CHANNELS = [
  { k: "h", deg: 0 }, { k: "b", deg: 60 }, { k: "t", deg: 120 },
  { k: "q", deg: 180 }, { k: "d", deg: 240 }, { k: "f", deg: 300 },
];
const MOVES = ["↻", "↺", "↑", "↓", "←", "→", "↗", "↘", "↖", "↙"];

/* Ableiten, nicht kopieren: Name -> Seed -> alles andere. Immer gleich. */
function derive(name: string) {
  let h = 2166136261;
  for (let i = 0; i < name.length; i++) {
    h ^= name.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const rnd = (salt: number) => {
    let x = (h ^ Math.imul(salt + 1, 2654435761)) >>> 0;
    x ^= x << 13; x ^= x >> 17; x ^= x << 5;
    return (x >>> 0) / 4294967296;
  };
  const p = Math.round(rnd(1) * 40);
  const v = Math.round(rnd(2) * 40);
  const i = Math.round(rnd(3) * 40);
  const vital = Math.round(((p + v + i) / 3) * 10) / 10;
  const tokens = name.replace(/\.tar$/, "").split("+");
  const charge = tokens.reduce((a, t) => a + (t.length % 3 === 0 ? 0 : t.length % 2 ? 1 : -1), 0);
  const frame = 1 + Math.floor(rnd(4) * 81);
  const mana = Math.round((0.5 + rnd(5)) * 100) / 100;
  const aura = 1 + Math.floor(rnd(6) * 9);
  const kraft = Math.round((0.5 + rnd(7)) * 100) / 100;
  const fuelRaw = Math.round(vital + mana * 10 + kraft * 5);
  const fuel = Math.min(fuelRaw, 40); /* f(x) = min(x,40) · HOME 40 */
  const ch = CHANNELS[Math.floor(rnd(8) * 6)];
  return {
    name, tokens, seed: (h >>> 0).toString(16).padStart(8, "0"),
    p, v, i, vital, charge, frame,
    gx: ((frame - 1) % 9) + 1, gy: Math.floor((frame - 1) / 9) + 1,
    mana, aura, kraft, fuelRaw, fuel,
    channel: ch.k, deg: ch.deg,
    move: MOVES[Math.floor(rnd(9) * MOVES.length)],
  };
}
type D = ReturnType<typeof derive>;

/* Basic Füllung: 7 Dateien pro Ordner */
function basicFiles(d: D): { file: string; content: string }[] {
  const id = {
    name: d.name, seed: d.seed, tokens: d.tokens,
    frame: d.frame, channel: d.channel, grad: d.deg, move: d.move,
    formel: "f(x)=min(x,40)", home: 40, "f²": "f",
  };
  const geo = { grid: "9x9", x: d.gx, y: d.gy, frame: d.frame, von: 81, orbit_grad: d.deg, kanal: d.channel };
  const fuel = {
    p: d.p, v: d.v, i: d.i, vital: d.vital, charge: d.charge,
    mana_flow: d.mana, aura_radius: d.aura, kraft_force: d.kraft,
    fuel_roh: d.fuelRaw, fuel: d.fuel, deckel: "min(x,40) · HOME 40",
  };
  const html = `<!doctype html>
<html lang="de"><meta charset="utf-8">
<title>${d.name}</title>
<body style="background:#070b0a;color:#e8f5ef;font-family:monospace;padding:24px">
<h1 style="color:#00ffd0;font-size:20px;word-break:break-all">${d.name}</h1>
<p>Frame ${d.frame}/81 · Grid ${d.gx},${d.gy} · Kanal ${d.channel} ${d.deg}° · ${d.move}</p>
<p style="color:#ffcc33">FUEL ${d.fuel}/40 · vital ${d.vital} · charge ${d.charge > 0 ? "+" : ""}${d.charge}</p>
<p>MANA ${d.mana} · AURA ${d.aura} · KRAFT ${d.kraft}</p>
<p>f(x)=min(x,40) · f²=f · HOME 40 · HALT = ZIEL</p>
</body></html>
`;
  const zeuge = `ZEUGE · ${d.name}\nseed ${d.seed} · frame ${d.frame}/81 · fuel ${d.fuel}/40\nALT bleibt. Nur anhaengen, nie loeschen.\n`;
  const readme = `# ${d.name}\n\nWER   RAWATOR fuellt, Ordner traegt, PQ zeugt\nWIE   Name -> Seed ${d.seed} -> ableiten, nicht kopieren\nWAS   Frame ${d.frame}/81 · Grid ${d.gx},${d.gy} · Kanal ${d.channel} ${d.deg}° · ${d.move}\nWARUM FUEL ${d.fuel}/40 · vital ${d.vital} · charge ${d.charge} · HOME 40\n\nf(x)=min(x,40) · f²=f · 1 Klick = 1 Schritt · HALT = ZIEL\n`;
  return [
    { file: "id.json", content: JSON.stringify(id, null, 2) + "\n" },
    { file: "geo.json", content: JSON.stringify(geo, null, 2) + "\n" },
    { file: "fuel.json", content: JSON.stringify(fuel, null, 2) + "\n" },
    { file: "index.html", content: html },
    { file: "zeuge.log", content: zeuge },
    { file: "README.md", content: readme },
    { file: "HALT", content: "HALT = ZIEL\nKein Leerlauf. Naechster Schritt nur auf Befehl.\n" },
  ];
}

/* Echter TAR (ustar), im Browser gepackt */
function tarBytes(entries: { path: string; content: string | null }[]): Uint8Array {
  const enc = new TextEncoder();
  const blocks: Uint8Array[] = [];
  const put = (buf: Uint8Array, off: number, s: string) => buf.set(enc.encode(s), off);
  for (const e of entries) {
    const data = e.content === null ? new Uint8Array(0) : enc.encode(e.content);
    const head = new Uint8Array(512);
    put(head, 0, e.path.slice(0, 100));
    put(head, 100, "0000644\0");
    put(head, 108, "0000000\0");
    put(head, 116, "0000000\0");
    put(head, 124, data.length.toString(8).padStart(11, "0") + "\0");
    put(head, 136, "00000000000\0");
    head.fill(0x20, 148, 156);
    put(head, 156, e.content === null ? "5" : "0");
    put(head, 257, "ustar\0");
    put(head, 263, "00");
    let sum = 0;
    head.forEach((b) => (sum += b));
    put(head, 148, sum.toString(8).padStart(6, "0") + "\0 ");
    blocks.push(head);
    if (data.length) {
      const padded = new Uint8Array(Math.ceil(data.length / 512) * 512);
      padded.set(data);
      blocks.push(padded);
    }
  }
  blocks.push(new Uint8Array(1024));
  const total = blocks.reduce((a, b) => a + b.length, 0);
  const out = new Uint8Array(total);
  let off = 0;
  for (const b of blocks) { out.set(b, off); off += b.length; }
  return out;
}

function downloadTar(filename: string, folders: D[]) {
  const entries: { path: string; content: string | null }[] = [];
  for (const d of folders) {
    entries.push({ path: d.name + "/", content: null });
    for (const f of basicFiles(d)) entries.push({ path: `${d.name}/${f.file}`, content: f.content });
  }
  const bytes = tarBytes(entries);
  const url = URL.createObjectURL(new Blob([bytes.buffer as ArrayBuffer], { type: "application/x-tar" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  return { files: entries.filter((e) => e.content !== null).length, kb: Math.round(bytes.length / 102.4) / 10 };
}

export default function App() {
  const all = useMemo(() => FOLDERS.map(derive), []);
  const [sel, setSel] = useState(17); /* Rawator+81 zuerst */
  const [filled, setFilled] = useState<Set<string>>(new Set());
  const [file, setFile] = useState("fuel.json");
  const [msg, setMsg] = useState("");
  const d = all[sel];
  const files = basicFiles(d);
  const shown = files.find((f) => f.file === file) ?? files[0];

  const fillOne = () => {
    if (filled.has(d.name)) {
      setMsg(`f²=f · ${d.name} schon voll — nichts geändert, kein Leck.`);
      return;
    }
    setFilled(new Set(filled).add(d.name));
    setMsg(`Betankt: ${d.name} · FUEL ${d.fuel}/40 · 7 Dateien Basic Füllung.`);
  };
  const fillAll = () => {
    if (filled.size === 21) {
      setMsg("f²=f · alle 21 schon voll — nichts geändert.");
      return;
    }
    setFilled(new Set(FOLDERS));
    setMsg("Alle 21 Ordner betankt. Jetzt in TAR rein und runterladen.");
  };
  const packOne = () => {
    setFilled(new Set(filled).add(d.name));
    const r = downloadTar(d.name.replace(/\.tar$/, "") + ".basic.tar", [d]);
    setMsg(`TAR gepackt: ${r.files} Dateien · ${r.kb} KB · in D:\\729°\\ entpacken = Ordner gefüllt.`);
  };
  const packAll = () => {
    setFilled(new Set(FOLDERS));
    const r = downloadTar("729-basic-fuellung.tar", all);
    setMsg(`TAR gepackt: 21 Ordner · ${r.files} Dateien · ${r.kb} KB · in D:\\729°\\ entpacken = alle gefüllt.`);
  };

  const bar = (label: string, val: number, max: number, color: string) => (
    <div>
      <div className="flex justify-between text-xs" style={{ color: "var(--dim)" }}>
        <span>{label}</span><span style={{ color }}>{val}</span>
      </div>
      <div className="h-2 mt-1" style={{ background: "var(--panel2)", border: "1px solid var(--line)" }}>
        <div className="h-full" style={{ width: `${Math.min(100, (val / max) * 100)}%`, background: color }} />
      </div>
    </div>
  );

  return (
    <div data-safe-area-inset-root className="min-h-screen overflow-x-clip font-mono"
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)", background: "var(--bg)", color: "var(--ink)" }}>
      <main className="mx-auto max-w-6xl px-3 pb-10 sm:px-5">
        <header className="pt-5 pb-4" style={{ borderBottom: "2px solid var(--cyan)" }}>
          <p className="text-xs tracking-widest" style={{ color: "var(--cyan)" }}>RAWATOR · TAR REIN · BASIC FÜLLUNG</p>
          <h1 className="mt-1 font-bold leading-tight" style={{ fontSize: "clamp(24px,6vw,40px)" }}>
            21 leere Ordner betanken
          </h1>
          <p className="mt-2 text-sm" style={{ color: "var(--dim)" }}>
            Name → Seed → FUEL ableiten, nicht kopieren. f(x)=min(x,40) · f²=f · HOME 40
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button onClick={fillAll} className="flex items-center gap-2 px-4 py-2.5 text-sm font-bold"
              style={{ background: "var(--cyan)", color: "#04231b" }}>
              <Fuel size={16} /> Alle 21 füllen ({filled.size}/21)
            </button>
            <button onClick={packAll} className="flex items-center gap-2 px-4 py-2.5 text-sm font-bold"
              style={{ background: "var(--gold)", color: "#2b1f00" }}>
              <Archive size={16} /> Alle 21 in TAR rein ↓
            </button>
          </div>
          {msg && (
            <p className="mt-3 px-3 py-2 text-sm [overflow-wrap:anywhere]"
              style={{ border: "1px solid var(--cyan)", color: "var(--cyan)", background: "var(--panel)" }}>{msg}</p>
          )}
        </header>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {/* Links: die Tanks */}
          <section aria-label="21 Ordner" style={{ border: "1px solid var(--line)", background: "var(--panel)" }}>
            <p className="px-3 py-2 text-xs" style={{ color: "var(--dim)", borderBottom: "1px solid var(--line)" }}>
              D:\729°\ · 21 Ordner · {filled.size} voll · {21 - filled.size} leer
            </p>
            <ul>
              {all.map((f, idx) => {
                const isSel = idx === sel;
                const isFull = filled.has(f.name);
                return (
                  <li key={f.name}>
                    <button onClick={() => setSel(idx)}
                      className="flex w-full items-center gap-2 px-3 py-2 text-left text-[13px]"
                      style={{
                        background: isSel ? "var(--panel2)" : "transparent",
                        borderLeft: `3px solid ${isSel ? "var(--cyan)" : "transparent"}`,
                        color: isSel ? "var(--ink)" : "var(--dim)",
                      }}>
                      <Folder size={15} style={{ color: isFull ? "var(--gold)" : "var(--dim)", flexShrink: 0 }} />
                      <span className="min-w-0 flex-1 break-all">{f.name}</span>
                      <span className="shrink-0 text-xs" style={{ color: isFull ? "var(--cyan)" : "var(--pink)" }}>
                        {isFull ? `⛽ ${f.fuel}/40` : "leer"}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Rechts: ein Ordner, seine Füllung */}
          <section aria-label="Ordner Füllung" className="min-w-0" style={{ border: "1px solid var(--line)", background: "var(--panel)" }}>
            <div className="px-4 py-3" style={{ borderBottom: "1px solid var(--line)" }}>
              <h2 className="break-all text-base font-bold" style={{ color: "var(--gold)" }}>{d.name}</h2>
              <p className="mt-1 text-xs" style={{ color: "var(--dim)" }}>
                Seed {d.seed} · Frame {d.frame}/81 · Grid {d.gx},{d.gy} · Kanal {d.channel} {d.deg}° · {d.move} ·
                charge {d.charge > 0 ? "+" : ""}{d.charge} · vital {d.vital}
              </p>
            </div>

            <div className="grid gap-3 px-4 py-4">
              {bar(`FUEL roh ${d.fuelRaw} → gedeckelt`, d.fuel, 40, "var(--cyan)")}
              <div className="grid grid-cols-3 gap-3">
                {bar("p", d.p, 40, "var(--gold)")}
                {bar("v", d.v, 40, "var(--gold)")}
                {bar("i", d.i, 40, "var(--gold)")}
              </div>
              <p className="text-sm">
                <span style={{ color: "var(--cyan)" }}>MANA {d.mana}</span>{" · "}
                <span style={{ color: "var(--gold)" }}>AURA {d.aura}</span>{" · "}
                <span style={{ color: "var(--pink)" }}>KRAFT {d.kraft}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                <button onClick={fillOne} className="flex items-center gap-2 px-4 py-2.5 text-sm font-bold"
                  style={{ background: "var(--cyan)", color: "#04231b" }}>
                  {filled.has(d.name) ? <Check size={16} /> : <Fuel size={16} />}
                  {filled.has(d.name) ? "Schon voll · f²=f" : "Diesen Ordner füllen"}
                </button>
                <button onClick={packOne} className="flex items-center gap-2 px-4 py-2.5 text-sm font-bold"
                  style={{ border: "1px solid var(--gold)", color: "var(--gold)" }}>
                  <Download size={16} /> In TAR rein ↓
                </button>
              </div>
            </div>

            <div className="px-4 pb-4">
              <p className="mb-2 flex items-center gap-2 text-xs" style={{ color: "var(--dim)" }}>
                <PackageOpen size={14} /> BASIC FÜLLUNG · 7 DATEIEN
              </p>
              <div className="flex flex-wrap gap-1.5">
                {files.map((f) => (
                  <button key={f.file} onClick={() => setFile(f.file)}
                    className="px-2.5 py-1.5 text-xs"
                    style={{
                      border: `1px solid ${file === f.file ? "var(--cyan)" : "var(--line)"}`,
                      color: file === f.file ? "var(--cyan)" : "var(--dim)",
                      background: file === f.file ? "var(--panel2)" : "transparent",
                    }}>
                    {f.file}
                  </button>
                ))}
              </div>
              <pre className="mt-2 max-h-72 overflow-auto whitespace-pre-wrap break-all p-3 text-xs leading-relaxed"
                style={{ background: "#050807", border: "1px solid var(--line)", color: "var(--ink)" }}>
                {shown.content}
              </pre>
              <p className="mt-3 text-xs leading-relaxed" style={{ color: "var(--dim)" }}>
                So geht er rein: TAR runterladen → in <span style={{ color: "var(--ink)" }}>D:\729°\</span> entpacken →
                die 7 Dateien landen im Ordner. RAWATOR erfindet nichts dazu: alles aus dem Namen abgeleitet,
                zweimal füllen ändert nichts.
              </p>
            </div>
          </section>
        </div>

        <footer className="mt-5 text-center text-xs" style={{ color: "var(--dim)" }}>
          NC-1 LETS DO IT → NC-2 DOO → NC-3 DOOR · HALT = ZIEL
        </footer>
      </main>
    </div>
  );
}
