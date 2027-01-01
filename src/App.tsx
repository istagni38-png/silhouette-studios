import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'

const sizes = ['XS', 'S', 'M', 'L', 'XL']
const fullMeasures = ['Girovita', 'Girofianchi', 'Cavallo ant.', 'Interno gamba', 'Ampiezza fondo']
const shortMeasures = ['Girovita', 'Girofianchi', 'Interno gamba', 'Lunghezza']
const products = [
  { id: 'corset', name: 'Corset Curve Flared', fit: 'Flare', price: 85, line: 'Lavaggio dirty vintage · Lacci laterali', description: "Jeans svasati in denim rigido con lavaggio dirty vintage, baffature e schiariture. Cuciture ergonomiche diagonali lungo la gamba, cinque tasche con rivetti e allacciatura a corsetto sui fianchi.", details: 'Pannelli laterali in PU. Dettagli e stringhe in pelle riciclata con occhielli in lega metallica.', columns: fullMeasures, measurements: [[65,89,23.5,82,29.5],[69,93,24,82,30.5],[73,97,24.5,83,31.5],[77,101,25,83,32.5],[81,105,25.5,84,33.5]] },
  { id: 'lace', name: 'Lace Veil Straight', fit: 'Straight', price: 95, line: 'Vita media · Pizzo floreale', description: 'Jeans a vita media e gamba dritta. Pannelli laterali in pizzo floreale semitrasparente con allacciatura regolabile, bordo velato sul fondo, cinque tasche e chiusura frontale con zip e bottone.', details: 'Inserti in pizzo, nastri in raso e occhielli in metallo.', columns: shortMeasures, measurements: [['64–68',90,80,106],['68–72',94,80,107],['72–76',98,81,108],['76–80',102,81,109],['80–84',106,82,110]] },
  { id: 'wild', name: 'Wild West Flare', fit: 'Flare', price: 102, line: 'Vita bassa · Frange in camoscio', description: 'Jeans bootcut a vita bassa con lavaggio vintage, schiariture leggere e cucitura centrale lungo la gamba. Frange lungo i fianchi, allacciatura intrecciata laterale, cinque tasche e chiusura con zip e bottone.', details: 'Frange e profili delle tasche in pelle scamosciata.', columns: shortMeasures, measurements: [['64–68',90,82,107],['68–72',94,82,108],['72–76',98,83,109],['76–80',102,83,110],['80–84',106,84,111]] },
  { id: 'zebra', name: 'Zebra Lace-Up Straight Denim', fit: 'Straight', price: 109, line: 'Lavaggio medio-chiaro · Tasche zebrate', description: 'Jeans a gamba dritta con lavaggio medio-chiaro vintage, cinque tasche e allacciatura incrociata lungo la cucitura laterale. I lacci sono funzionali sui fianchi e decorativi lungo la gamba.', details: 'Lacci in pelle riciclata, occhielli con finitura argento antico e tasche posteriori in cavallino stampa zebra.', columns: fullMeasures, measurements: [[65,89,27.5,82,23],[69,93,28,82,23.5],[73,97,28.5,83,24],[77,101,29,83,24.5],[81,105,29.5,84,25]] },
  { id: 'obi', name: 'Obi Sash High-Waist Straight Denim', fit: 'Straight', price: 100, line: 'Vita altissima · Fascia obi bordeaux', description: 'Jeans a vita altissima e gamba dritta e lunga, con lavaggio indaco scuro vintage, cinque tasche e fascia obi strutturata a pieghe orizzontali con lacci regolabili sul retro.', details: 'Fascia in raso strutturato riciclato con laccetti in tinta e rivetti con finitura bronzo antico.', columns: fullMeasures, measurements: [[64,89,32,83,23.5],[68,93,32.5,83,24],[72,97,33,84,24.5],[76,101,33.5,84,25],[80,105,34,85,25.5]] },
  { id: 'velvet', name: 'Velvet Back-Lace Straight Denim', fit: 'Straight', price: 89, line: 'Vita alta · Fiocco in velluto', description: 'Jeans a vita alta e gamba dritta, con lavaggio blu medio vintage, piega centrale stirata, cinque tasche e allacciatura a corsetto sul carré posteriore.', details: 'Fiocco e stringhe in velluto riciclato bordeaux, occhielli, rivetti e bottone con finitura argento antico.', columns: fullMeasures, measurements: [[65,89,28,81,22.5],[69,93,28.5,81,23],[73,97,29,82,23.5],[77,101,29.5,82,24],[81,105,30,83,24.5]] },
]
type Product = (typeof products)[number]
type Item = { product: Product; size: string; quantity: number }
const money = (value: number) => new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(value)
const primary = 'inline-flex min-h-12 items-center justify-center gap-4 bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-[#65292d]'
const field = 'mt-2 w-full min-h-12 border border-line bg-white/40 px-3 py-2 text-ink'
const eyebrow = 'text-sm font-bold uppercase tracking-[0.18em]'
const shell = 'mx-auto w-full max-w-[1500px] px-5 sm:px-9 lg:px-14'

function Icon({ name }: { name: 'arrow' | 'bag' | 'plus' | 'close' | 'down' }) {
  const paths = { arrow: 'M3 9h12m-5-5 5 5-5 5', bag: 'M4 6h10l1.2 10H2.8L4 6Zm2.5.5V4a2.5 2.5 0 0 1 5 0v2.5', plus: 'M4 9h10M9 4v10', close: 'm4 4 10 10M14 4 4 14', down: 'M9 3v12m-5-5 5 5 5-5' }
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.3"><path d={paths[name]} /></svg>
}

function Photo({ id, alt, className, eager = false }: { id: string; alt: string; className: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed ? <div role="img" aria-label={alt} className="grid h-full min-h-40 w-full place-items-center bg-sand p-5 text-center">Foto non disponibile</div> : <img className={className} src={`${import.meta.env.BASE_URL}denim/${id}.webp`} alt={alt} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} />
}

const productThumbnail = (id: string) => `pilot-${id}-front`

function ProductGallery({ product }: { product: Product }) {
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const views = [
    { id: productThumbnail(product.id), label: 'Fronte' },
    { id: `pilot-${product.id}-side`, label: 'Vista laterale' },
  ]
  if (product.id !== 'corset') views.push({ id: `pilot-${product.id}-back`, label: 'Retro' })

  function show(index: number) {
    const element = track.current
    if (!element) return
    element.scrollTo({ left: index * element.clientWidth, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }

  return <div role="group" aria-label={`Foto di ${product.name}`}>
    <div className="overflow-hidden border border-brass/50 bg-sand">
      <div id={`gallery-${product.id}`} ref={track} className="flex aspect-[3/5] snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none]" onScroll={event => {
        const { scrollLeft, clientWidth } = event.currentTarget
        if (clientWidth) setActive(Math.round(scrollLeft / clientWidth))
      }}>
        {views.map(({ id, label }, index) => <div key={id} aria-hidden={index !== active} className="h-full w-full shrink-0 snap-start snap-always overflow-hidden">
          <Photo id={`wall/${id}`} alt={`${product.name} — ${label.toLowerCase()}`} className="block h-full w-full object-contain" />
        </div>)}
      </div>
    </div>
    <div className="grid min-h-11 grid-cols-[44px_1fr_44px] items-center border-b border-brass/30 text-brass">
      {views.length > 1 && <button type="button" aria-label={`Vista precedente di ${product.name}`} aria-controls={`gallery-${product.id}`} disabled={active === 0} onClick={() => show(active - 1)} className="grid size-11 place-items-center hover:text-paper disabled:text-paper/45"><span className="rotate-180"><Icon name="arrow" /></span></button>}
      <p aria-live="polite" className="col-start-2 row-start-1 text-center text-sm font-semibold">{views[active]?.label ?? 'Fronte'}{views.length > 1 && <span className="ml-2 font-normal">{active + 1}/{views.length}</span>}</p>
      {views.length > 1 && <button type="button" aria-label={`Vista successiva di ${product.name}`} aria-controls={`gallery-${product.id}`} disabled={active === views.length - 1} onClick={() => show(active + 1)} className="col-start-3 row-start-1 grid size-11 place-items-center hover:text-paper disabled:text-paper/45"><Icon name="arrow" /></button>}
    </div>
  </div>
}

function Dialog({ label, close, children, wide }: { label: string; close: () => void; children: ReactNode; wide?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const node = dialog.current
    if (!node) return
    const active = document.activeElement
    node.showModal()
    const old = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      node.close()
      document.body.style.overflow = old
      if (active instanceof HTMLElement && active.isConnected) active.focus()
    }
  }, [])
  return <dialog ref={dialog} aria-label={label} onCancel={event => { event.preventDefault(); close() }} onClick={event => { if (event.target === event.currentTarget) close() }} className={`fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] overflow-y-auto bg-paper text-ink shadow-2xl backdrop:bg-ink/65 ${wide ? 'max-w-5xl' : 'max-w-xl'}`}>
    <div className="relative pt-14 sm:pt-0">
      <button type="button" aria-label="Chiudi" onClick={close} autoFocus className="absolute right-3 top-3 z-10 grid size-11 place-items-center border border-line bg-paper hover:bg-white"><Icon name="close" /></button>
      {children}
    </div>
  </dialog>
}

function ProductDetail({ product, add }: { product: Product; add: (size: string) => void }) {
  const [size, setSize] = useState('')
  return <div className="grid sm:grid-cols-[0.87fr_1fr]">
    <div className="overflow-hidden bg-sand max-sm:max-h-[55vh]"><Photo id={productThumbnail(product.id)} alt={product.name} className="h-full max-h-[80dvh] w-full object-contain max-sm:max-h-[55vh]" /></div>
    <div className="p-5 sm:px-8 sm:pb-8 sm:pt-14">
      <p className={eyebrow}>{product.fit} / Pilot</p>
      <h2 className="mt-3 font-display text-3xl leading-tight">{product.name}</h2>
      <p className="mt-3 text-lg font-semibold">{money(product.price)}</p>
      <p className="mt-5 leading-relaxed text-muted">{product.description}</p>
      <p className="mt-3 text-sm leading-relaxed text-muted"><strong>Composizione:</strong> denim rigido non elasticizzato, 100% cotone (peso stimato 11–12 oz). {product.details}</p>
      <form className="mt-5" onSubmit={event => { event.preventDefault(); if (size) add(size) }}>
        <label className="block text-sm font-bold">Taglia <select required value={size} onChange={event => setSize(event.target.value)} className={field}><option value="">Seleziona la taglia</option>{sizes.map((s, i) => <option key={s} value={s}>{s} ({38 + 2 * i} IT)</option>)}</select></label>
        <button className={`${primary} mt-4 w-full`}>Aggiungi al carrello <Icon name="bag" /></button>
      </form>
      <details className="mt-5 border-y border-line">
        <summary className="py-3 font-semibold">Guida alle misure (cm)</summary>
        <p className="mb-3 text-sm text-muted">Il denim rigido si ammorbidisce con l’uso. Se sei tra due taglie, prova quella superiore.</p>
        <div className="grid grid-cols-1 gap-2 pb-4 min-[420px]:grid-cols-2">
          {product.measurements.map((row, i) => <div key={sizes[i]} className="border border-line p-3 text-sm"><h3 className="mb-2 font-bold">{sizes[i]} · {38 + i * 2} IT</h3><dl>{row.map((value, j) => <div key={product.columns[j]} className="flex justify-between gap-2"><dt>{product.columns[j]}</dt><dd>{String(value).replace('.', ',')}</dd></div>)}</dl></div>)}
        </div>
      </details>
    </div>
  </div>
}

const treatments = [
  { name: 'Lacci e corsetteria', description: 'Intrecci laterali o sul retro, ispirati ai modelli della capsule.' },
  { name: 'Inserti e applicazioni', description: 'Pizzo, frange o tasche a contrasto per cambiare il carattere del denim.' },
  { name: 'Un progetto su misura', description: 'Raccontaci il dettaglio che hai in mente per i tuoi jeans.' },
]

const atelierColors = {
  Nero: '#252025',
  Cacao: '#603c2e',
  Bordeaux: '#742d43',
  Avorio: '#eedfc7',
  Champagne: '#c5a57e',
  Indaco: '#283954',
  'Blu fumo': '#556777',
  'Bronzo antico': '#826243',
  'Argento brunito': '#77747b',
} as const
type AtelierColor = keyof typeof atelierColors
type MaterialChoice = { id: string; color: AtelierColor }

const atelierMaterials: { id: string; name: string; description: string; colors: AtelierColor[] }[] = [
  { id: 'pelle', name: 'Pelle recuperata', description: 'Per inserti strutturati e profili delle tasche.', colors: ['Nero', 'Cacao', 'Bordeaux'] },
  { id: 'camoscio', name: 'Camoscio', description: 'Morbido e opaco, per pannelli e frange western.', colors: ['Nero', 'Cacao', 'Bordeaux'] },
  { id: 'pizzo', name: 'Pizzo floreale', description: 'Una trasparenza delicata lungo i fianchi o al fondo.', colors: ['Avorio', 'Nero', 'Bordeaux'] },
  { id: 'seta', name: 'Lacci in raso di seta', description: 'Una finitura luminosa per intrecci e fiocchi.', colors: ['Champagne', 'Nero', 'Bordeaux', 'Indaco'] },
  { id: 'velluto', name: 'Velluto', description: 'Profondo e morbido, per fiocchi e dettagli da corsetteria.', colors: ['Bordeaux', 'Nero', 'Cacao'] },
  { id: 'denim', name: 'Denim a contrasto', description: 'Per inserti tono su tono o patchwork a vista.', colors: ['Indaco', 'Blu fumo', 'Nero'] },
  { id: 'jacquard', name: 'Jacquard rétro', description: 'Trame a rilievo per tasche e inserti decorativi.', colors: ['Bordeaux', 'Cacao', 'Champagne'] },
  { id: 'canete', name: 'Nastro in caneté', description: 'Una trama a coste per bordi e allacciature opache.', colors: ['Nero', 'Bordeaux', 'Avorio'] },
  { id: 'satin', name: 'Raso strutturato', description: 'Per fusciacche a pieghe e inserti dalla forma definita.', colors: ['Bordeaux', 'Champagne', 'Indaco'] },
  { id: 'occhielli', name: 'Occhielli metallici', description: 'Due finiture per incorniciare i lacci.', colors: ['Bronzo antico', 'Argento brunito'] },
]

const materialLabel = (choice: MaterialChoice) => `${atelierMaterials.find(item => item.id === choice.id)?.name} · ${choice.color}`
const materialValue = (choice: MaterialChoice) => `${choice.id}:${choice.color}`

type MaterialSelectionProps = { choice: MaterialChoice | null; onChange: (choice: MaterialChoice | null) => void }

function MaterialSampler({ choice, onChange, start }: MaterialSelectionProps & { start: () => void }) {
  return <section aria-labelledby="sampler-title" className="border-t border-brass/40 bg-[#2d1115] text-paper">
    <div className={`${shell} py-12 sm:py-16`}>
      <p className={`${eyebrow} text-brass`}>Atelier / Campionario</p>
      <h2 id="sampler-title" className="mt-3 font-display text-4xl leading-none sm:text-6xl">Materiali e finiture</h2>
      <p className="mt-4 max-w-xl leading-relaxed">Scegli il materiale e la tonalità da cui partire. Potrai indicare altri abbinamenti nelle note del progetto.</p>
      <p className="mt-2 max-w-xl text-sm text-brass">Le immagini mostrano la trama e la finitura di ogni materiale. Usa i campioni sotto ogni foto per scegliere la tonalità.</p>
      <fieldset className="mt-6">
        <legend className="mb-3 text-sm font-semibold text-brass">Scegli un campione</legend>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {atelierMaterials.map(material => <div key={material.id} className={`border p-4 ${choice?.id === material.id ? 'border-brass bg-[#462029]' : 'border-brass/35 bg-[#35161b]'}`}>
            <div className="mb-4 aspect-[3/2] overflow-hidden border border-brass/30 bg-[#2d1115]">
              <Photo id={`material-${material.id}`} alt={`Dettaglio illustrativo: ${material.name.toLowerCase()}`} className="h-full w-full object-cover" />
            </div>
            <h3 className="font-display text-2xl font-semibold leading-tight">{material.name}</h3>
            <p className="mt-1 text-sm leading-relaxed">{material.description}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {material.colors.map(color => {
                const selected = choice?.id === material.id && choice.color === color
                return <label key={color} className={`flex min-h-11 cursor-pointer items-center gap-2 border px-2.5 text-sm font-semibold focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brass ${selected ? 'border-brass bg-brass text-ink' : 'border-brass/40 hover:border-brass'}`}>
                  <input className="sr-only" type="radio" name="atelier-sample" checked={selected} aria-label={`${material.name}, ${color}`} onChange={() => onChange({ id: material.id, color })} />
                  <span aria-hidden="true" className="size-4 shrink-0 rounded-full border border-current/55" style={{ backgroundColor: atelierColors[color] }} />{color}
                </label>
              })}
            </div>
          </div>)}
        </div>
      </fieldset>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-brass/40 pt-5">
        <div>
          <p aria-live="polite" className="font-semibold">{choice ? `Scelta: ${materialLabel(choice)}` : 'Nessun campione selezionato'}</p>
          {choice && <button type="button" className="min-h-11 text-sm text-brass underline underline-offset-4" onClick={() => onChange(null)}>Rimuovi la selezione</button>}
        </div>
        <button type="button" onClick={start} className={paleButton}>Continua con il progetto <Icon name="arrow" /></button>
      </div>
    </div>
  </section>
}

function AtelierForm({ choice, onChange }: MaterialSelectionProps) {
  const [summary, setSummary] = useState<{ treatment: string; material: string; notes: string } | null>(null)
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setSummary({ treatment: String(data.get('treatment')), material: choice ? materialLabel(choice) : 'Da definire', notes: String(data.get('notes')).trim() })
  }
  return <div className="p-6 sm:p-9">
    <p className={eyebrow}>Atelier / Anteprima</p>
    <h2 className="mt-4 font-display text-3xl">{summary ? 'Il tuo progetto' : 'Personalizza i tuoi jeans'}</h2>
    {summary ? <div className="mt-5" role="status">
      <p className="font-semibold">{summary.treatment}</p>
      <p className="mt-2 text-sm"><strong>Materiale e tonalità:</strong> {summary.material}</p>
      <p className="mt-2 whitespace-pre-wrap break-words text-muted">{summary.notes || 'Nessun dettaglio aggiuntivo.'}</p>
      <p className="mt-5 border-t border-line pt-4 text-sm text-muted">Questo riepilogo è visibile solo qui. Nessuna richiesta è stata inviata o salvata.</p>
      <button type="button" className={`${primary} mt-5`} onClick={() => setSummary(null)}>Inizia un altro progetto <Icon name="arrow" /></button>
    </div> : <form onSubmit={submit} className="mt-5 space-y-4">
      <p className="text-muted">Parti da un paio di jeans che possiedi già e immagina come trasformarlo.</p>
      <label className="block text-sm font-bold">Scegli un intervento<select required name="treatment" defaultValue="" className={field}><option value="">Seleziona un intervento</option>{treatments.map(item => <option key={item.name}>{item.name}</option>)}</select></label>
      <label className="block min-w-0 text-sm font-bold">Materiale e tonalità <span className="font-normal">(facoltativo)</span>
        <select value={choice ? materialValue(choice) : ''} className={field} onChange={event => {
          const value = event.target.value
          const match = atelierMaterials.flatMap(item => item.colors.map(color => ({ id: item.id, color }))).find(sample => materialValue(sample) === value)
          onChange(match ?? null)
        }}>
          <option value="">Da definire</option>
          {atelierMaterials.map(item => <optgroup key={item.id} label={item.name}>
            {item.colors.map(color => <option key={color} value={materialValue({ id: item.id, color })}>{item.name} · {color}</option>)}
          </optgroup>)}
        </select>
      </label>
      <label className="block text-sm font-bold">Raccontaci la tua idea <span className="font-normal">(facoltativo)</span><textarea name="notes" rows={4} maxLength={1200} placeholder="Colore, lavaggio o dettagli da aggiungere..." className={field} /></label>
      <p className="text-sm text-muted">Modalità demo: il modulo non invia e non salva i dati.</p>
      <button className={primary}>Visualizza il riepilogo <Icon name="arrow" /></button>
    </form>}
  </div>
}

const paleButton = 'inline-flex min-h-12 items-center justify-center gap-4 bg-paper px-6 py-3 text-sm font-bold text-ink hover:bg-brass'
const heroTitle = 'font-display text-[clamp(2.9rem,8vw,6.75rem)] font-medium leading-[0.88] tracking-[-0.05em]'

function HeroLinks() {
 return <div className="flex flex-wrap items-center justify-[inherit] gap-x-6 gap-y-2">
    <a href="#capsule" className={paleButton}>Esplora Pilot <Icon name="arrow" /></a>
    <a href="#atelier" className="inline-flex min-h-12 items-center gap-2 text-sm font-semibold underline underline-offset-[6px]">Personalizza i tuoi jeans <Icon name="down" /></a>
  </div>
}

function HomeHero() {
 return <section aria-labelledby="hero" className="relative isolate flex min-h-[580px] items-center justify-center overflow-hidden bg-[#331216] px-5 py-20 text-center text-paper md:min-h-[670px]">
    <div className="absolute inset-0 -z-20">
      <Photo id="after-hours-salone" eager alt="Salone bordeaux con archi vuoti, lampadario dorato, divano avorio e tappeto zebrato" className="h-full w-full object-cover object-[54%_55%]" />
    </div>
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(38,12,15,.76)_0%,rgba(38,12,15,.65)_44%,rgba(38,12,15,.18)_100%)]" />
    <div aria-hidden="true" className="pointer-events-none absolute inset-3 border border-brass/60 md:inset-6" />
    <div className="max-w-2xl px-3">
      <p className={`${eyebrow} mb-7 text-brass`}>Silhouette Studios</p>
      <h1 id="hero" className={heroTitle}><em>Denim designed<br /> around you</em></h1>
      <p aria-hidden="true" className="my-5 text-brass">───── &nbsp; ✦ &nbsp; ─────</p>
      <p className="mx-auto mb-6 max-w-sm text-base leading-relaxed md:text-lg">Denim da sera, da giorno, da reinventare. Sei modelli tra lacci, velluto e contrasti.</p>
     <div className="flex justify-center"><HeroLinks /></div>
    </div>
    <p className="absolute bottom-5 right-6 bg-[#331216] px-2 py-1 text-xs font-semibold uppercase tracking-widest text-paper md:bottom-8 md:right-9">Ispirazione / Moodboard</p>
  </section>
}

const navLinks = [
  ['Home', 'inizio'],
  ['Capsule', 'capsule'],
  ['Atelier', 'atelier'],
  ['About us', 'about-us'],
  ['Contatti', 'contatti'],
  ['Materiali', 'materiali'],
  ['FAQ', 'faq'],
] as const

type Page = (typeof navLinks)[number][1]

function readPage(): Page {
  const hash = window.location.hash.slice(1)
  return navLinks.find(([, id]) => id === hash)?.[1] ?? 'inizio'
}

const faqs = [
  ['Come faccio a sapere quali misure devo mandarvi?', 'Non serve essere una sarta! Dopo la richiesta riceverai una scheda illustrata con 2 passaggi semplicissimi da fare con un metro morbido: la circonferenza della vita e quella dei fianchi. In alternativa, puoi usare una spilla da balia per segnare di quanto stringere il jeans e mostrarcelo in foto.'],
  ['Quali tipi di jeans posso inviarvi?', 'Puoi inviarci quasi tutti i jeans in denim rigido o leggermente elasticizzato, sia a vita alta che media. Se il tuo capo è molto elasticizzato o presenta già usure vicino alle cuciture laterali, mandaci una foto prima della spedizione: ti confermeremo in anticipo se l’intervento è adatto.'],
  ['Come funziona la spedizione del mio capo e se ho paura che vada perso?', 'Ogni invio è tracciabile dall’inizio alla fine. Ti consigliamo di imballare il jeans in una busta impermeabile e riceverai una conferma via email appena il pacco entra nel nostro atelier. Allo stesso modo, il ritorno a casa avviene sempre con corriere tracciato.'],
  [
    'Posso scegliere io il tessuto dell’inserto sui fianchi?',
    <>Sì. Nel <a href="#atelier" className="inline-flex min-h-11 items-center font-semibold text-brass underline underline-offset-4">campionario dell’Atelier</a> puoi vedere le finiture e scegliere il materiale e la tonalità. Se hai in mente un abbinamento particolare, puoi indicarlo nelle note del progetto.</>,
  ],
  ['Quanto tempo richiede la personalizzazione e quanto costa?', 'In media la lavorazione richiede 10–14 giorni lavorativi dal momento in cui il jeans arriva in atelier (più i tempi di spedizione). Il prezzo varia in base alla complessità dell’intervento e al tessuto scelto, ma riceverai sempre un preventivo chiaro e confermato prima di spedire il capo, senza sorprese finali.'],
  [
    'Quali sono le condizioni per il cambio taglia o il reso?',
    "Capsule Pilot (capi pronti): puoi richiedere il cambio taglia o il reso entro 14 giorni dalla consegna. Il jeans dovrà essere integro, mai indossato e completo di laccetti ed etichetta originale. Per avviare la procedura ti basterà scriverci via email indicando il numero d'ordine: ti invieremo le istruzioni per la spedizione di rientro.",
    'Servizio Atelier (capi personalizzati): trattandosi di lavorazioni sartoriali eseguite su misura sul tuo jeans, il reso non è previsto. Tuttavia, se al ricevimento la vestibilità in vita o un dettaglio non dovessero risultare perfetti, puoi contattarci entro 7 giorni dalla consegna per valutare insieme un piccolo ritocco di rifinitura.',
  ],
] as const

function NavigationMenu({ page }: { page: Page }) {
  const [open, setOpen] = useState(false)
  const region = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !region.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [open])

  return <div ref={region} className="relative z-30 justify-self-start" onBlur={event => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false)
  }} onKeyDown={event => {
    if (open && event.key === 'Escape') { event.preventDefault(); setOpen(false); trigger.current?.focus() }
  }}>
    <button ref={trigger} type="button" aria-expanded={open} aria-controls="site-navigation" aria-label={open ? 'Chiudi menu di navigazione' : 'Apri menu di navigazione'} onClick={() => setOpen(!open)} className="flex min-h-11 min-w-11 items-center justify-center gap-2 text-sm font-semibold hover:underline">
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 6h18M3 12h18M3 18h18" /></svg><span className="hidden sm:inline">Menu</span>
    </button>
    <nav id="site-navigation" aria-label="Navigazione principale" hidden={!open} className="absolute left-0 top-full mt-2 w-[min(17rem,calc(100vw-2.5rem))] border border-line bg-paper p-2 text-ink shadow-xl">
      {navLinks.map(([label, id]) => <a key={id} aria-current={page === id ? 'page' : undefined} className="flex min-h-11 items-center justify-between gap-3 px-3 py-2 text-sm font-semibold hover:bg-ink/10 aria-[current=page]:bg-ink/10" href={`#${id}`} onClick={() => {
        setOpen(false)
        if (page === id) trigger.current?.focus()
      }}>{label}<Icon name="arrow" /></a>)}
    </nav>
  </div>
}

const studioSections = [
  { id: 'about-us', title: 'About us', heading: 'Silhouette Studios', copy: 'Pilot è la nostra prima capsule: sei modi di reinterpretare il denim. Con l’Atelier portiamo lo stesso approccio ai jeans che hai già.' },
  { id: 'materiali', title: 'Materiali', heading: 'Denim e dettagli', copy: 'Dietro ogni inserto c’è una scelta precisa di sostenibilità: lavoriamo recuperando materiali di scarto per dare nuova vita a tessuti e dettagli che altrimenti andrebbero sprecati. Stiamo sperimentando un mix di texture e contrasti — dalla pelle ai lacci, dal raso al pizzo, fino alle frange e agli inserti metallici — per creare soluzioni pratiche ma cariche di carattere. Ridurre gli sprechi e valorizzare le eccedenze ci permette di costruire un progetto più responsabile, dove ogni rifinitura racconta una seconda possibilità per i materiali e una vestibilità finalmente su misura per chi indossa il capo.', link: ['Esplora la capsule', '#capsule'] },
]

function ContactsPage() {
  const contactLink = 'inline-flex min-h-11 items-center font-semibold text-paper underline decoration-brass/60 underline-offset-4 hover:text-brass'
  return <section aria-labelledby="contact-title" className="bg-[#2d1115] text-paper">
    <div className="mx-auto w-full max-w-4xl px-5 py-14 sm:px-9 sm:py-20">
      <p className={`${eyebrow} text-brass`}>Contatti</p>
      <h1 id="contact-title" className="mt-4 font-display text-[clamp(3rem,7vw,5.5rem)] leading-none">Passa in Atelier o scrivici</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed">Che tu abbia dubbi sulla taglia della capsule o voglia spedirci il tuo jeans preferito per una personalizzazione su misura, siamo qui per guidarti in ogni passaggio.</p>
      <dl className="mt-9 grid gap-x-10 gap-y-6 sm:grid-cols-2">
        <div className="min-w-0 border-t border-brass/40 pt-4">
          <dt className="font-bold text-brass">Indirizzo (Atelier / Punto di ritiro)</dt>
          <dd className="mt-2">Via dei Poggi, 210 - 48121, Ravenna (RA)<span className="mt-1 block text-sm font-semibold text-brass">Sede simulata</span></dd>
        </div>
        <div className="min-w-0 border-t border-brass/40 pt-4">
          <dt className="font-bold text-brass">Email</dt>
          <dd><a className={`${contactLink} [overflow-wrap:anywhere]`} href="mailto:atelier@silhouettestudios.it">atelier@silhouettestudios.it</a><p className="text-sm">Rispondiamo entro 24–48 ore lavorative.</p></dd>
        </div>
        <div className="min-w-0 border-t border-brass/40 pt-4">
          <dt className="font-bold text-brass">Telefono / WhatsApp Sartoria</dt>
          <dd><a className={contactLink} href="tel:+390212567843">+39 02 12567843</a><p className="text-sm">Attivo dal lunedì al venerdì, 10:00 – 18:00.</p></dd>
        </div>
        <div className="min-w-0 border-t border-brass/40 pt-4">
          <dt className="font-bold text-brass">Orari di apertura (Atelier / Consegna capi)</dt>
          <dd className="mt-2 space-y-1">
            <p>Martedì – Venerdì: 10:30 – 19:00</p>
            <p>Sabato: 11:00 – 18:00 (su appuntamento)</p>
            <p>Domenica e Lunedì: chiuso</p>
          </dd>
        </div>
      </dl>
      <figure className="mt-10 border-t border-brass/40 pt-5">
        <figcaption className="mb-4">
          <h2 className="font-display text-3xl font-semibold">Mappa di riferimento</h2>
        </figcaption>
        <iframe
          title="Google Maps: Via dei Poggi 210, Ravenna"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11402.721634171028!2d12.20966386267212!3d44.3986818372206!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x477df912a8726ab9%3A0xc5d3ee811ef3dbd8!2sVia%20dei%20Poggi%2C%20210%2C%2048121%20Ravenna%20RA!5e0!3m2!1sit!2sit!4v1798378087233!5m2!1sit!2sit"
          width={600}
          height={450}
          className="block h-[300px] w-full border-0 bg-paper sm:h-[450px]"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
        <a className={contactLink} href="https://www.google.com/maps/search/?api=1&query=Via%20dei%20Poggi%20210%2C%2048121%20Ravenna">Apri in Google Maps</a>
      </figure>
    </div>
  </section>
}

function Heart({ filled = false }: { filled?: boolean }) {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.4"><path d="M10 16.8 3.3 10.4a3.8 3.8 0 0 1 5.4-5.3L10 6.4l1.3-1.3a3.8 3.8 0 0 1 5.4 5.3L10 16.8Z" /></svg>
}

export default function App() {
  const [page, setPage] = useState(readPage)
  const main = useRef<HTMLElement>(null)
  const previousPage = useRef(page)
  const [filter, setFilter] = useState('Tutti')
  const [view, setView] = useState<'cart' | 'product' | 'atelier' | 'favorites' | null>(null)
  const [selected, setSelected] = useState<Product>(products[0])
  const [cart, setCart] = useState<Item[]>([])
  const [checked, setChecked] = useState(false)
  const [favoriteIds, setFavoriteIds] = useState<string[]>([])
  const [atelierChoice, setAtelierChoice] = useState<MaterialChoice | null>(null)
  const visible = products.filter(product => filter === 'Tutti' || product.fit === filter)
  const favorites = products.filter(product => favoriteIds.includes(product.id))
  const count = cart.reduce((sum, item) => sum + item.quantity, 0)
  const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  const studioPage = studioSections.find(section => section.id === page)
  useEffect(() => {
    function syncPage() {
      setPage(readPage())
      setView(null)
    }
    window.addEventListener('hashchange', syncPage)
    return () => window.removeEventListener('hashchange', syncPage)
  }, [])
  useEffect(() => {
    const title = navLinks.find(([, id]) => id === page)?.[0]
    document.title = page === 'inizio' ? 'Silhouette Studios — Pilot Denim Capsule & Atelier' : `${title} — Silhouette Studios`
    if (previousPage.current !== page) {
      main.current?.focus({ preventScroll: true })
      window.scrollTo(0, 0)
      previousPage.current = page
    }
  }, [page])
  function toggleFavorite(id: string) {
    setFavoriteIds(previous => previous.includes(id) ? previous.filter(value => value !== id) : [...previous, id])
  }
  function update(product: Product, size: string, change: number) {
    setChecked(false)
    setCart(previous => {
      const found = previous.find(item => item.product.id === product.id && item.size === size)
      if (!found) return change > 0 ? [...previous, { product, size, quantity: change }] : previous
      return previous.map(item => item === found ? { ...item, quantity: item.quantity + change } : item).filter(item => item.quantity > 0)
    })
  }

  return <div className="flex min-h-screen flex-col font-sans">
    <header className="border-b border-brass/30 bg-[#2d1115] text-paper">
      <div className="mx-auto grid w-full max-w-[1500px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center bg-[#2d1115] px-3 pt-1 sm:px-9 md:min-h-[96px] md:gap-x-4 md:pt-0 lg:px-14">
        <div className="col-start-1 row-start-1 justify-self-start md:hidden">
          <NavigationMenu key={page} page={page} />
        </div>
        <nav aria-label="Navigazione principale" className="col-span-3 col-start-1 row-start-2 hidden flex-wrap items-center justify-center gap-x-5 border-t border-brass/30 md:flex xl:col-span-1 xl:row-start-1 xl:justify-start xl:gap-x-4 xl:border-t-0">
          {navLinks.map(([label, id]) => <a key={id} href={`#${id}`} aria-current={page === id ? 'page' : undefined} className="inline-flex min-h-11 items-center whitespace-nowrap text-sm font-semibold underline-offset-[6px] hover:underline aria-[current=page]:text-brass aria-[current=page]:underline">{label}</a>)}
        </nav>
        <a href="#inizio" aria-label="Silhouette Studios, inizio" className="col-span-3 col-start-1 row-start-2 flex min-h-16 flex-col items-center justify-center justify-self-center gap-1 pb-4 text-center text-[#fff8ee] md:col-span-1 md:col-start-2 md:row-start-1 md:py-2">
          <span className="font-['Fascinate',Georgia,serif] text-[26px] leading-tight md:text-[29px]">Silhouette</span>
          <span className="text-sm font-bold uppercase leading-tight tracking-[0.16em] sm:text-base">Studios</span>
        </a>
        <div className="col-start-3 row-start-1 flex items-center justify-self-end sm:gap-3">
          <button className="flex min-h-11 min-w-11 items-center justify-center gap-1.5 text-sm font-semibold hover:underline" onClick={() => setView('favorites')} aria-label={`Preferiti, ${favorites.length} modelli`}><Heart filled={favorites.length > 0} /><span className="hidden sm:inline">Preferiti</span><span>({favorites.length})</span></button>
          <button className="flex min-h-11 min-w-11 items-center justify-center gap-1.5 text-sm font-semibold hover:underline" onClick={() => { setChecked(false); setView('cart') }} aria-label={`Carrello, ${count} articoli`}><Icon name="bag" /><span className="hidden sm:inline">Carrello</span><span>({count})</span></button>
        </div>
      </div>
    </header>
    <main ref={main} tabIndex={-1} className={`flex flex-1 flex-col ${page === 'atelier' || page === 'faq' ? 'bg-[#5b2027]' : 'bg-[#2d1115]'}`}>
      {page === 'inizio' && <>
        <HomeHero />
        <section aria-labelledby="home-story-title" className="border-t border-brass/30 text-paper">
          <div className="mx-auto w-full max-w-3xl px-5 py-12 sm:px-9 sm:py-16">
            <h2 id="home-story-title" className="font-display text-4xl leading-none sm:text-5xl">Silhouette Studios</h2>
            <div className="mt-6 space-y-5 border-t border-brass/40 pt-6 leading-relaxed sm:text-lg">
              <p>Silhouette Studios è un brand di denim che nasce con l'obiettivo di rivoluzionare il modo di vivere e indossare i jeans. Il progetto parte dalla risoluzione del problema del waist gap, attraverso jeans con dettagli regolabili che si adattano alle diverse proporzioni corporee. La nostra prima proposta è una capsule collection di denim progettata e realizzata da zero, unendo funzionalità, comfort ed estetica.</p>
              <p>Ma Silhouette Studios vuole andare oltre il semplice prodotto, mettendo al centro l'unicità e l'individualità di ogni persona. Con il nostro servizio di personalizzazione, potrai inviarci un paio di jeans che possiedi già e scegliere materiali e tonalità dal campionario dell’<a href="#atelier" className="font-semibold text-brass underline underline-offset-4">Atelier</a>. Lavoreremo il tuo capo artigianalmente per renderlo unico e personale.</p>
              <p>Il brand combina materiali nuovi di alta qualità con tessuti riciclati, promuovendo un approccio più consapevole alla moda. L'artigianalità, la cura dei dettagli e la ricerca rappresentano elementi fondamentali della nostra identità. La nostra filosofia è quella di creare capi che si adattino alla persona, valorizzandone la silhouette e raccontandone l'identità.</p>
            </div>
          </div>
        </section>
      </>}
      {page === 'capsule' && <section aria-labelledby="capsule-title" className="bg-[#2d1115] text-paper">
        <div className={`${shell} pb-16 pt-11 sm:pb-20 sm:pt-14`}>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div><p className={eyebrow}>01 / La collezione</p><h1 id="capsule-title" className="mt-2 font-display text-[clamp(3rem,6vw,5.2rem)] leading-none tracking-[-0.045em]">La capsule <em>Pilot</em></h1></div>
        </div>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2" aria-label="Filtra per vestibilità">
            {['Tutti', 'Flare', 'Straight'].map(option => <button key={option} aria-pressed={filter === option} onClick={() => setFilter(option)} className={`min-h-11 border px-5 text-sm font-semibold ${filter === option ? 'border-brass bg-brass text-ink focus-visible:outline-paper' : 'border-current'}`}>{option}</button>)}
          </div>
          <p aria-live="polite" className="pb-1 text-sm font-medium">{visible.length} modelli</p>
        </div>
        <div className="grid grid-cols-1 gap-x-5 gap-y-8 min-[460px]:grid-cols-2 lg:grid-cols-3">
          {visible.map(product => <article key={product.id}>
            <ProductGallery product={product} />
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              <span className="bg-paper px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-ink">{product.fit}</span>
              <div className="flex flex-wrap items-center gap-1">
                <button type="button" aria-label={`${product.name} nei preferiti`} aria-pressed={favoriteIds.includes(product.id)} onClick={() => toggleFavorite(product.id)} className="grid size-11 place-items-center bg-paper text-ink hover:bg-brass focus-visible:outline-ink focus-visible:outline-offset-[-4px]"><Heart filled={favoriteIds.includes(product.id)} /></button>
                <button type="button" onClick={() => { setSelected(product); setView('product') }} aria-label={`Dettagli e taglie: ${product.name}`} className="min-h-11 bg-paper px-3 text-sm font-semibold text-ink hover:bg-brass focus-visible:outline-ink focus-visible:outline-offset-[-4px]">Dettagli e taglie</button>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h3 className="font-display text-xl font-semibold">{product.name}</h3><span className="whitespace-nowrap text-sm font-bold">{money(product.price)}</span>
            </div>
            <p className="mt-1 text-sm text-brass">{product.line}</p>
          </article>)}
        </div>
        </div>
      </section>}
      {page === 'contatti' && <ContactsPage />}
      {page === 'atelier' && <section aria-labelledby="atelier-title" className="bg-[#5b2027] text-paper">
        <div className={`${shell} grid items-center gap-8 py-12 md:grid-cols-[1fr_0.95fr] lg:gap-16 lg:py-16`}>
          <div>
            <p className={eyebrow}>02 / Atelier di personalizzazione</p>
            <h1 id="atelier-title" className="mt-4 font-display text-[clamp(2.6rem,5.7vw,5rem)] leading-[1.05] tracking-[-0.045em]">I tuoi jeans,<br /><em>una seconda vita.</em></h1>
            <p className="mt-5 max-w-lg leading-relaxed">Non serve comprare un altro paio. Parti da un denim che hai già e scegli un dettaglio che lo renda più tuo.</p>
            <ul className="mt-6 border-t border-current/30">
              {treatments.map((item, i) => <li key={item.name} className="flex gap-4 border-b border-current/30 py-3 text-sm"><span aria-hidden="true" className="font-semibold">0{i + 1}</span><div><strong>{item.name}</strong><p className="mt-1">{item.description}</p></div></li>)}
            </ul>
           <button onClick={() => setView('atelier')} className={`mt-6 ${paleButton}`}>Inizia il tuo progetto <Icon name="arrow" /></button>
          </div>
          <figure className="relative aspect-[1.15] overflow-hidden border border-current/40 bg-sand">
            <Photo id="detail" alt="Dettaglio dell’allacciatura bordeaux sul retro dei jeans Velvet" className="h-full w-full object-cover" />
            <figcaption className="absolute bottom-4 left-4 bg-paper px-3 py-2 text-xs font-bold uppercase tracking-widest text-ink">Dettagli / Velvet Back-Lace</figcaption>
          </figure>
        </div>
        <MaterialSampler choice={atelierChoice} onChange={setAtelierChoice} start={() => setView('atelier')} />
      </section>}
      {studioPage && <section aria-labelledby="studio-title" className="bg-[#2d1115] text-paper">
        <div className="mx-auto w-full max-w-3xl px-5 py-14 sm:px-9 sm:py-20">
          <p className={`${eyebrow} text-brass`}>{studioPage.title}</p>
          <h1 id="studio-title" className="mt-4 font-display text-[clamp(3rem,7vw,5.5rem)] leading-none">{studioPage.heading}</h1>
          <p className="mt-6 max-w-xl border-t border-brass/40 pt-6 text-lg leading-relaxed">{studioPage.copy}</p>
          {page === 'about-us' && <section aria-labelledby="our-story-title" className="mt-10 border-t border-brass/40 pt-6">
            <h2 id="our-story-title" className="font-display text-4xl leading-none">La nostra storia</h2>
            <div className="mt-5 max-w-xl space-y-4 leading-relaxed sm:text-lg">
              <p>Siamo tre studentesse universitarie che per un progetto si sono ritrovate davanti ad una missione da compiere: trovare una soluzione a quel fastidioso spazio vuoto dietro la schiena quando ci sediamo o camminiamo con un paio di jeans.</p>
              <p>Abbiamo deciso di smettere di adattare il nostro corpo ai pantaloni — e iniziare a fare l’opposto. Così abbiamo immaginato un modo per eliminare il back gap integrando inserti in materiali diversi, pensati per abbracciare le forme con naturalezza.</p>
              <p>Ma strada facendo ci siamo accorte che una soluzione tecnica può diventare anche un gesto d’identità: scegliere un tessuto dalla texture particolare significa trasformare un difetto comune in un dettaglio su misura, unico e personalizzabile.</p>
            </div>
          </section>}
          {page === 'about-us' && <figure className="mt-8">
            <div className="aspect-video overflow-hidden border border-brass/40 bg-[#331216]">
              <Photo id="material-study" alt="Campioni di denim indaco, pizzo avorio, nastri di velluto bordeaux e occhielli in ottone" className="h-full w-full object-cover" />
            </div>
            <figcaption className="mt-2 text-sm text-brass">Studio dei materiali: denim, pizzo, velluto e occhielli.</figcaption>
          </figure>}
          {page === 'about-us' && <section aria-labelledby="pilot-story-title" className="mt-10 border-t border-brass/40 pt-6">
            <h2 id="pilot-story-title" className="font-display text-4xl leading-none">Pilot</h2>
            <div className="mt-5 max-w-xl space-y-4 leading-relaxed sm:text-lg">
              <p className="font-semibold text-brass">Pilot è la prima capsule collection di Silhouette Studios.</p>
              <p>Il nome prende ispirazione dagli episodi pilota delle serie televisive: il punto di partenza di una storia, il momento in cui un'idea prende forma e viene messa alla prova per la prima volta. Allo stesso modo, questa collezione rappresenta il debutto del brand e il primo passo verso una nuova visione del denim.</p>
              <p>La capsule è composta da sei modelli di jeans progettati per affrontare uno dei problemi più comuni nella vestibilità del denim: il waist gap, ovvero lo spazio che spesso si crea tra la vita del pantalone e il corpo. Attraverso dettagli regolabili e soluzioni costruttive ispirate alla corsetteria vittoriana, ogni capo è pensato per adattarsi alle diverse silhouette, valorizzandone le proporzioni senza comprometterne il comfort.</p>
              <p>La ricerca dei materiali è un elemento fondamentale del progetto. I jeans sono realizzati principalmente in denim 100% cotone, selezionato per garantire qualità, resistenza e durata nel tempo. Accanto ai materiali nuovi, vengono integrati tessuti recuperati e materiali di scarto, reinterpretati attraverso lavorazioni artigianali che conferiscono unicità a ogni capo.</p>
              <p>L'estetica della collezione nasce dall'incontro tra passato e contemporaneità. L'immaginario western emerge attraverso dettagli come le frange e il carattere autentico del denim, mentre influenze boho e vintage si intrecciano con elementi delicati come il pizzo e finiture realizzate a mano. Il risultato è una collezione che combina funzionalità, ricerca stilistica e sostenibilità.</p>
              <p>Pilot non è soltanto una collezione, ma una dichiarazione d'intenti. È l'inizio di un percorso che mette al centro la persona, celebrandone l'individualità attraverso capi che si adattano al corpo e ne raccontano la storia. Ogni jeans è pensato per essere vissuto, personalizzato e trasformato nel tempo, mantenendo come valori fondamentali artigianalità, qualità e identità.</p>
            </div>
          </section>}
          {studioPage.link && <a href={studioPage.link[1]} className={`${paleButton} mt-6`}>{studioPage.link[0]} <Icon name="arrow" /></a>}
        </div>
      </section>}
      {page === 'faq' && <section aria-labelledby="faq-title" className="bg-[#5b2027] text-paper">
        <div className={`${shell} grid gap-6 py-12 md:grid-cols-[0.75fr_1.25fr] md:gap-12 md:py-16`}>
          <div><p className={eyebrow}>06 / FAQ</p><h1 id="faq-title" className="mt-3 font-display text-[clamp(2.6rem,5vw,4.6rem)] leading-none">Domande frequenti</h1></div>
          <div className="divide-y divide-current/30 border-y border-current/30">
            {faqs.map(([question, ...paragraphs]) => <details key={question} className="group">
              <summary className="flex min-h-12 list-none items-center justify-between gap-4 py-3 font-semibold [&::-webkit-details-marker]:hidden">{question}<span className="shrink-0 group-open:hidden"><Icon name="plus" /></span><span aria-hidden="true" className="hidden w-[18px] shrink-0 text-center group-open:inline">−</span></summary>
              <div className="space-y-3 pb-4 pr-6 leading-relaxed">
                {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
              </div>
            </details>)}
          </div>
        </div>
      </section>}
    </main>
    <footer className={`${shell} flex flex-wrap items-center justify-between gap-4 py-8`}>
      <a href="#inizio" className="inline-flex min-h-11 items-center font-display text-xl font-semibold tracking-widest">SILHOUETTE STUDIOS</a>
      <p className="text-sm text-muted">Anteprima dimostrativa · Nessun pagamento o invio di richieste</p>
    </footer>
    {view === 'product' && <Dialog label={selected.name} close={() => setView(null)} wide><ProductDetail key={selected.id} product={selected} add={size => { update(selected, size, 1); setView('cart') }} /></Dialog>}
    {view === 'atelier' && <Dialog label="Personalizza i tuoi jeans" close={() => setView(null)}><AtelierForm choice={atelierChoice} onChange={setAtelierChoice} /></Dialog>}
    {view === 'favorites' && <Dialog label="Preferiti" close={() => setView(null)}>
      <div className="p-6 sm:p-9">
        <p className={eyebrow}>Capsule Pilot</p>
        <h2 className="mt-3 font-display text-4xl">I tuoi preferiti</h2>
        {favorites.length ? <ul className="mt-5 divide-y divide-line border-y border-line">
          {favorites.map(product => <li key={product.id} className="flex items-center gap-3 py-3">
            <button type="button" onClick={() => { setSelected(product); setView('product') }} className="flex min-h-11 min-w-0 flex-1 items-center gap-3 text-left hover:underline">
              <span className="h-20 w-14 shrink-0 overflow-hidden bg-sand"><Photo id={productThumbnail(product.id)} alt="" className="h-full w-full object-contain" /></span>
              <span className="min-w-0 font-semibold">{product.name}<span className="block text-sm font-medium text-muted">{money(product.price)}</span></span>
            </button>
            <button type="button" aria-label={`Rimuovi ${product.name} dai preferiti`} onClick={() => toggleFavorite(product.id)} className="grid size-11 shrink-0 place-items-center border border-line hover:bg-brass"><Icon name="close" /></button>
          </li>)}
        </ul> : <div className="mt-5"><p className="mb-4 text-muted">Tocca il cuore su un modello Pilot per ritrovarlo qui.</p><button type="button" onClick={() => { setView(null); window.location.hash = 'capsule' }} className={primary}>Esplora la capsule <Icon name="arrow" /></button></div>}
        <p className="mt-5 text-sm text-muted">La lista è disponibile solo in questa sessione di anteprima.</p>
      </div>
    </Dialog>}
    {view === 'cart' && <Dialog label="Carrello" close={() => setView(null)}>
      <div className="p-6 sm:p-9">
        <p className={eyebrow}>Shop / Anteprima</p>
        <h2 className="mt-3 font-display text-4xl">Il tuo carrello</h2>
        {!count ? <><p className="my-5 text-muted">Il carrello è vuoto.</p><a href="#capsule" onClick={() => setView(null)} className={primary}>Esplora la capsule <Icon name="arrow" /></a></> : <>
          <ul className="mt-6 border-t border-line">{cart.map(({product, size, quantity}) => <li key={`${product.id}-${size}`} className="flex gap-3 border-b border-line py-3">
            <div className="h-24 w-16 shrink-0 overflow-hidden bg-sand"><Photo id={productThumbnail(product.id)} alt="" className="h-full w-full object-contain" /></div>
            <div className="min-w-0 flex-1"><p className="font-semibold">{product.name}</p><p className="text-sm text-muted">Taglia {size} · {money(product.price)}</p><div className="mt-1 flex items-center gap-2 text-sm"><button className="size-11 border border-line hover:bg-white" aria-label={`Diminuisci quantità di ${product.name}, taglia ${size}`} onClick={() => update(product, size, -1)}>−</button><span>{quantity}</span><button className="size-11 border border-line hover:bg-white" aria-label={`Aumenta quantità di ${product.name}, taglia ${size}`} onClick={() => update(product, size, 1)}>+</button></div></div>
          </li>)}</ul>
          <div className="my-5 flex justify-between gap-3 font-bold" aria-live="polite"><span>Totale articoli</span><span>{money(total)}</span></div>
          {checked ? <p role="status" className="border border-line p-4 text-sm">Simulazione completata. Nessun ordine è stato creato e nessun pagamento è stato addebitato.</p> : <button onClick={() => setChecked(true)} className={`${primary} w-full`}>Simula l’acquisto <Icon name="arrow" /></button>}
        </>}
      </div>
    </Dialog>}
  </div>
}
