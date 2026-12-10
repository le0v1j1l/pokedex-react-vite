import { useEffect, useMemo, useState } from 'react'
import { Search, Heart, SlidersHorizontal, X, ChevronRight, Sparkles, LoaderCircle, ArrowUpRight } from 'lucide-react'

const TYPES = ['Todos', 'normal', 'fire', 'water', 'electric', 'grass', 'ice', 'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug', 'rock', 'ghost', 'dragon']
const typeNames = { normal:'Normal', fire:'Fuego', water:'Agua', electric:'Eléctrico', grass:'Planta', ice:'Hielo', fighting:'Lucha', poison:'Veneno', ground:'Tierra', flying:'Volador', psychic:'Psíquico', bug:'Bicho', rock:'Roca', ghost:'Fantasma', dragon:'Dragón', steel:'Acero', dark:'Siniestro', fairy:'Hada' }
const pad = n => String(n).padStart(3, '0')
const imageOf = id => `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`

function App() {
  const [pokemon, setPokemon] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [type, setType] = useState('Todos')
  const [favorites, setFavorites] = useState(() => JSON.parse(localStorage.getItem('stellar-favs') || '[]'))
  const [onlyFavs, setOnlyFavs] = useState(false)
  const [selected, setSelected] = useState(null)
  const [detail, setDetail] = useState(null)
  const [detailLoading, setDetailLoading] = useState(false)

  useEffect(() => {
    fetch('https://pokeapi.co/api/v2/pokemon?limit=60')
      .then(r => r.json())
      .then(async data => {
        const results = await Promise.all(data.results.map(async p => {
          const item = await fetch(p.url).then(r => r.json())
          return { id: item.id, name: item.name, image: imageOf(item.id), types: item.types.map(t => t.type.name), height: item.height, weight: item.weight, stats: item.stats }
        }))
        setPokemon(results)
      })
      .catch(() => setPokemon([]))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => localStorage.setItem('stellar-favs', JSON.stringify(favorites)), [favorites])

  const filtered = useMemo(() => pokemon.filter(p => {
    const matchesSearch = p.name.includes(search.toLowerCase()) || String(p.id).includes(search)
    const matchesType = type === 'Todos' || p.types.includes(type)
    const matchesFav = !onlyFavs || favorites.includes(p.id)
    return matchesSearch && matchesType && matchesFav
  }), [pokemon, search, type, onlyFavs, favorites])

  const toggleFavorite = id => setFavorites(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])

  async function openDetail(p) {
    setSelected(p); setDetail(null); setDetailLoading(true)
    try {
      const data = await fetch(`https://pokeapi.co/api/v2/pokemon/${p.id}`).then(r => r.json())
      setDetail(data)
    } catch { setDetail(null) }
    finally { setDetailLoading(false) }
  }

  return <div className="app-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="topbar">
      <a className="brand" href="#"><span className="brand-ball"><span /></span><span>POKÉDEX<span className="brand-light">STELLAR</span></span></a>
      <div className="top-meta"><span className="live-dot" /> POKÉMON DATABASE <span className="meta-divider">/</span> GEN I</div>
      <button className={`favorite-toggle ${onlyFavs ? 'active' : ''}`} onClick={() => setOnlyFavs(!onlyFavs)}><Heart size={16} fill={onlyFavs ? 'currentColor' : 'none'} /> Favoritos <span>{favorites.length}</span></button>
    </header>

    <main className="main-content">
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={14} /> TU UNIVERSO POKÉMON</div>
          <h1>Descubre tu<br /><em>próxima aventura.</em></h1>
          <p>Explora criaturas extraordinarias, conoce sus habilidades y crea tu colección ideal.</p>
          <div className="hero-stats"><div><strong>060</strong><span>ESPECIES</span></div><i /><div><strong>018</strong><span>TIPOS</span></div><i /><div><strong>∞</strong><span>AVENTURAS</span></div></div>
        </div>
        <div className="hero-art">
          <div className="orbit orbit-a" /><div className="orbit orbit-b" />
          <div className="hero-glow" />
          <img src={imageOf(6)} alt="Charizard" />
          <div className="art-label"><span>001 — 060</span><b>POKÉMON INDEX</b></div>
          <div className="art-star star-one">✦</div><div className="art-star star-two">✧</div>
        </div>
      </section>

      <section className="catalog">
        <div className="section-heading"><div><span className="eyebrow muted">BASE DE DATOS</span><h2>Explora el catálogo<span className="heading-period">.</span></h2></div><div className="result-count">{filtered.length} <span>RESULTADOS</span></div></div>
        <div className="toolbar">
          <div className="search-box"><Search size={18} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Busca por nombre o número..." /><kbd>⌘ K</kbd></div>
          <div className="filter-label"><SlidersHorizontal size={15} /> FILTRAR POR TIPO</div>
        </div>
        <div className="type-filters">{TYPES.map(t => <button key={t} onClick={() => setType(t)} className={`type-chip ${type === t ? 'selected' : ''} ${t !== 'Todos' ? `type-${t}` : ''}`}>{t === 'Todos' ? 'Todos' : typeNames[t] || t}</button>)}</div>

        {loading ? <div className="loading-state"><LoaderCircle className="spin" size={28} /><span>Conectando con la PokéAPI...</span></div> :
          filtered.length ? <div className="pokemon-grid">{filtered.map(p => <article className={`pokemon-card ${p.types[0]}`} key={p.id} onClick={() => openDetail(p)}>
            <button className={`card-heart ${favorites.includes(p.id) ? 'is-fav' : ''}`} aria-label="Agregar a favoritos" onClick={e => {e.stopPropagation(); toggleFavorite(p.id)}}><Heart size={17} fill={favorites.includes(p.id) ? 'currentColor' : 'none'} /></button>
            <span className="pokemon-number">N.º {pad(p.id)}</span><div className="pokemon-image-wrap"><div className="image-halo" /><img src={p.image} alt={p.name} loading="lazy" /></div>
            <div className="pokemon-info"><h3>{p.name}</h3><div className="type-list">{p.types.map(t => <span className={`type-badge ${t}`} key={t}>{typeNames[t] || t}</span>)}</div></div>
            <div className="card-arrow"><ChevronRight size={17} /></div>
          </article>)}</div> : <div className="empty-state"><div>⌕</div><h3>No encontramos Pokémon</h3><p>Prueba con otro nombre, número o tipo.</p><button onClick={() => {setSearch('');setType('Todos');setOnlyFavs(false)}}>Limpiar filtros</button></div>}
      </section>
    </main>
    <footer><div className="footer-brand"><span className="brand-ball"><span /></span> POKÉDEX STELLAR</div><span>Hecho para entrenadores curiosos.</span><a href="https://pokeapi.co/" target="_blank" rel="noreferrer">DATOS: POKÉAPI <ArrowUpRight size={13}/></a></footer>

    {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className={`detail-modal ${selected.types[0]}`} onClick={e => e.stopPropagation()}>
      <button className="modal-close" onClick={() => setSelected(null)}><X size={20}/></button>
      <div className="detail-visual"><span className="detail-number">N.º {pad(selected.id)}</span><div className="detail-circle"/><img src={selected.image} alt={selected.name}/></div>
      <div className="detail-content"><span className="eyebrow muted">FICHA POKÉMON</span><h2>{selected.name}</h2><div className="type-list">{selected.types.map(t => <span className={`type-badge ${t}`} key={t}>{typeNames[t] || t}</span>)}</div>
        {detailLoading ? <div className="detail-loading"><LoaderCircle className="spin"/> Cargando datos...</div> : detail && <><div className="measurements"><div><span>ALTURA</span><b>{(detail.height / 10).toFixed(1)} m</b></div><div><span>PESO</span><b>{(detail.weight / 10).toFixed(1)} kg</b></div></div><h4>ESTADÍSTICAS BASE</h4>{detail.stats.map(s => <div className="stat-row" key={s.stat.name}><span>{s.stat.name.replace('special-attack','At. Esp.').replace('special-defense','Def. Esp.').replace('attack','Ataque').replace('defense','Defensa').replace('hp','PS').replace('speed','Velocidad')}</span><div className="stat-track"><i style={{width:`${Math.min(s.base_stat, 150) / 150 * 100}%`}}/></div><b>{s.base_stat}</b></div>)}</>}
        <button className={`save-button ${favorites.includes(selected.id) ? 'saved' : ''}`} onClick={() => toggleFavorite(selected.id)}><Heart size={17} fill={favorites.includes(selected.id) ? 'currentColor' : 'none'}/>{favorites.includes(selected.id) ? 'En tus favoritos' : 'Añadir a favoritos'}</button>
      </div>
    </div></div>}
  </div>
}

export default App
