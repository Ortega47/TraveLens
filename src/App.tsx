import { useState } from 'react'
import './App.css'

type Destination = {
  id: number
  name: string
  country: string
  emoji: string
  description: string
  tags: string[]
}

type ItineraryDay = {
  day: number
  destinations: Destination[]
}

const DESTINATIONS: Destination[] = [
  { id: 1, name: 'París', country: 'Francia', emoji: '🗼', description: 'La ciudad del amor, arte y gastronomía.', tags: ['cultura', 'romántico', 'arte'] },
  { id: 2, name: 'Tokio', country: 'Japón', emoji: '🏯', description: 'Metrópolis futurista con tradición milenaria.', tags: ['tecnología', 'gastronomía', 'cultura'] },
  { id: 3, name: 'Nueva York', country: 'EE.UU.', emoji: '🗽', description: 'La ciudad que nunca duerme.', tags: ['urbano', 'negocios', 'arte'] },
  { id: 4, name: 'Bali', country: 'Indonesia', emoji: '🌴', description: 'Paraíso tropical con espiritualidad única.', tags: ['playa', 'naturaleza', 'espiritual'] },
  { id: 5, name: 'Roma', country: 'Italia', emoji: '🏛️', description: 'Historia viva en cada esquina.', tags: ['historia', 'gastronomía', 'cultura'] },
  { id: 6, name: 'Machu Picchu', country: 'Perú', emoji: '🏔️', description: 'Ciudad inca perdida en las nubes.', tags: ['aventura', 'historia', 'naturaleza'] },
  { id: 7, name: 'Dubái', country: 'EAU', emoji: '🌆', description: 'Lujo y modernidad en el desierto.', tags: ['lujo', 'compras', 'urbano'] },
  { id: 8, name: 'Barcelona', country: 'España', emoji: '🎨', description: 'Arte, playa y arquitectura Gaudí.', tags: ['arte', 'playa', 'gastronomía'] },
  { id: 9, name: 'Kioto', country: 'Japón', emoji: '⛩️', description: 'Templos, geishas y jardines zen.', tags: ['cultura', 'espiritual', 'historia'] },
  { id: 10, name: 'Santorini', country: 'Grecia', emoji: '🌅', description: 'Vistas al mar Egeo de ensueño.', tags: ['romántico', 'playa', 'lujo'] },
  { id: 11, name: 'Praga', country: 'República Checa', emoji: '🏰', description: 'La ciudad de las cien torres.', tags: ['historia', 'arquitectura', 'cultura'] },
  { id: 12, name: 'Ciudad de México', country: 'México', emoji: '🌮', description: 'Cultura vibrante y gastronomía inigualable.', tags: ['cultura', 'gastronomía', 'historia'] },
]

const ALL_TAGS = ['todos', 'cultura', 'playa', 'aventura', 'romántico', 'gastronomía', 'historia', 'naturaleza', 'lujo', 'arte']

export default function App() {
  const [search, setSearch] = useState('')
  const [activeTag, setActiveTag] = useState('todos')
  const [itinerary, setItinerary] = useState<ItineraryDay[]>([
    { day: 1, destinations: [] },
  ])
  const [selectedDay, setSelectedDay] = useState(1)
  const [addedMap, setAddedMap] = useState<Record<string, boolean>>({})

  const filtered = DESTINATIONS.filter((d) => {
    const matchSearch =
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.country.toLowerCase().includes(search.toLowerCase())
    const matchTag = activeTag === 'todos' || d.tags.includes(activeTag)
    return matchSearch && matchTag
  })

  function addToItinerary(dest: Destination) {
    const key = `${dest.id}-${selectedDay}`
    if (addedMap[key]) return
    setItinerary((prev) =>
      prev.map((d) =>
        d.day === selectedDay ? { ...d, destinations: [...d.destinations, dest] } : d
      )
    )
    setAddedMap((prev) => ({ ...prev, [key]: true }))
  }

  function removeFromItinerary(dayNum: number, destId: number) {
    const key = `${destId}-${dayNum}`
    setItinerary((prev) =>
      prev.map((d) =>
        d.day === dayNum
          ? { ...d, destinations: d.destinations.filter((x) => x.id !== destId) }
          : d
      )
    )
    setAddedMap((prev) => {
      const next = { ...prev }
      delete next[key]
      return next
    })
  }

  function addDay() {
    const next = itinerary.length + 1
    setItinerary((prev) => [...prev, { day: next, destinations: [] }])
    setSelectedDay(next)
  }

  function removeDay(dayNum: number) {
    if (itinerary.length === 1) return
    const updated = itinerary
      .filter((d) => d.day !== dayNum)
      .map((d, i) => ({ ...d, day: i + 1 }))
    setItinerary(updated)
    const newKeys: Record<string, boolean> = {}
    updated.forEach((d) => {
      d.destinations.forEach((dest) => {
        newKeys[`${dest.id}-${d.day}`] = true
      })
    })
    setAddedMap(newKeys)
    setSelectedDay(updated[0]?.day ?? 1)
  }

  const totalDests = itinerary.reduce((acc, d) => acc + d.destinations.length, 0)

  return (
    <div className="tl-app">
      <header className="tl-header">
        <div className="tl-header-inner">
          <div className="tl-logo">
            <span className="tl-logo-icon">✈️</span>
            <span className="tl-logo-text">TraveLens</span>
          </div>
          <p className="tl-tagline">Descubre. Planifica. Viaja.</p>
        </div>
      </header>

      <main className="tl-main">
        <section className="tl-search-section" aria-label="Búsqueda de destinos">
          <h2 className="tl-section-title">Explorar Destinos</h2>
          <div className="tl-search-bar">
            <span className="tl-search-icon">🔍</span>
            <input
              className="tl-search-input"
              type="text"
              placeholder="Buscar destino o país..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Buscar destino"
            />
            {search && (
              <button className="tl-search-clear" onClick={() => setSearch('')} aria-label="Limpiar búsqueda">
                ✕
              </button>
            )}
          </div>
          <div className="tl-tags" role="list" aria-label="Filtros">
            {ALL_TAGS.map((tag) => (
              <button
                key={tag}
                role="listitem"
                className={`tl-tag ${activeTag === tag ? 'tl-tag--active' : ''}`}
                onClick={() => setActiveTag(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        </section>

        <div className="tl-day-selector">
          <span className="tl-day-label">Agregar a día:</span>
          <div className="tl-day-buttons">
            {itinerary.map((d) => (
              <button
                key={d.day}
                className={`tl-day-btn ${selectedDay === d.day ? 'tl-day-btn--active' : ''}`}
                onClick={() => setSelectedDay(d.day)}
              >
                Día {d.day}
              </button>
            ))}
            <button className="tl-day-btn tl-day-btn--add" onClick={addDay}>
              + Día
            </button>
          </div>
        </div>

        <section className="tl-destinations" aria-label="Lista de destinos">
          {filtered.length === 0 ? (
            <div className="tl-empty">
              <span>😕</span>
              <p>No se encontraron destinos.</p>
            </div>
          ) : (
            <div className="tl-grid">
              {filtered.map((dest) => {
                const isAdded = !!addedMap[`${dest.id}-${selectedDay}`]
                return (
                  <article key={dest.id} className="tl-card">
                    <div className="tl-card-emoji">{dest.emoji}</div>
                    <div className="tl-card-body">
                      <h3 className="tl-card-name">{dest.name}</h3>
                      <span className="tl-card-country">{dest.country}</span>
                      <p className="tl-card-desc">{dest.description}</p>
                      <div className="tl-card-tags">
                        {dest.tags.map((t) => (
                          <span key={t} className="tl-card-tag">#{t}</span>
                        ))}
                      </div>
                    </div>
                    <button
                      className={`tl-card-btn ${isAdded ? 'tl-card-btn--added' : ''}`}
                      onClick={() => addToItinerary(dest)}
                      disabled={isAdded}
                    >
                      {isAdded ? '✓ Agregado' : '+ Agregar al Día ' + selectedDay}
                    </button>
                  </article>
                )
              })}
            </div>
          )}
        </section>

        <section className="tl-itinerary" aria-label="Itinerario">
          <div className="tl-itinerary-header">
            <h2 className="tl-section-title">
              Mi Itinerario
              {totalDests > 0 && (
                <span className="tl-badge">{totalDests}</span>
              )}
            </h2>
          </div>
          {itinerary.every((d) => d.destinations.length === 0) ? (
            <div className="tl-itinerary-empty">
              <span>🗺️</span>
              <p>Tu itinerario está vacío. ¡Agrega destinos!</p>
            </div>
          ) : (
            <div className="tl-itinerary-days">
              {itinerary.map((day) => (
                <div key={day.day} className="tl-day">
                  <div className="tl-day-header">
                    <h3 className="tl-day-title">Día {day.day}</h3>
                    {itinerary.length > 1 && (
                      <button
                        className="tl-day-remove"
                        onClick={() => removeDay(day.day)}
                        aria-label={`Eliminar día ${day.day}`}
                      >
                        ✕
                      </button>
                    )}
                  </div>
                  {day.destinations.length === 0 ? (
                    <p className="tl-day-empty">Sin destinos aún.</p>
                  ) : (
                    <ul className="tl-day-list">
                      {day.destinations.map((dest) => (
                        <li key={dest.id} className="tl-day-item">
                          <span className="tl-day-item-emoji">{dest.emoji}</span>
                          <span className="tl-day-item-name">{dest.name}</span>
                          <span className="tl-day-item-country">{dest.country}</span>
                          <button
                            className="tl-day-item-remove"
                            onClick={() => removeFromItinerary(day.day, dest.id)}
                            aria-label={`Quitar ${dest.name} del día ${day.day}`}
                          >
                            ✕
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="tl-footer">
        <p>TraveLens — Planifica tu próxima aventura ✈️</p>
      </footer>
    </div>
  )
}
