import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Icon, type IconName } from './Icon'
import { articles, img, members, type Gear, type Outing, type Place } from '../data'

export function Logo({ color = 'cream', className }: { color?: 'cream' | 'dark'; className?: string }) {
  return <img src={img(`logo-${color}.png`)} alt="Field & Stream" className={`logo ${className ?? ''}`} width={259} height={49} />
}

/** "MY FISHING OUTINGS" style label: first word ink, rest orange (Display/Section label). */
export function SectionLabel({ lead, accent, as: Tag = 'h2', className }: { lead: string; accent: string; as?: 'h2' | 'h3'; className?: string }) {
  return (
    <Tag className={`section-label ${className ?? ''}`}>
      {lead} <span>{accent}</span>
    </Tag>
  )
}

type BtnProps = {
  children: ReactNode
  variant?: 'primary' | 'accent' | 'olive' | 'secondary' | 'outline'
  size?: 'L' | 'M' | 'S'
  icon?: IconName
  onClick?: () => void
  to?: string
  href?: string
  className?: string
  type?: 'button' | 'submit'
  disabled?: boolean
}

export function Button({ children, variant = 'primary', size = 'M', icon, onClick, to, href, className, type = 'button', disabled }: BtnProps) {
  const cls = `btn btn-${variant} btn-${size} ${className ?? ''}`
  const inner = (
    <>
      {icon && (
        <span className="btn-icon">
          <Icon name={icon} size={size === 'L' ? 18 : 14} strokeWidth={3} />
        </span>
      )}
      {children}
    </>
  )
  if (to)
    return (
      <Link to={to} className={cls} onClick={onClick}>
        {inner}
      </Link>
    )
  if (href)
    return (
      <a href={href} className={cls} target="_blank" rel="sponsored noopener noreferrer">
        {inner}
      </a>
    )
  return (
    <button type={type} className={cls} onClick={onClick} disabled={disabled}>
      {inner}
    </button>
  )
}

export function CapsBar({ children, variant = 'olive', onClick, to }: { children: ReactNode; variant?: 'olive' | 'accent'; onClick?: () => void; to?: string }) {
  if (to)
    return (
      <Link className={`caps-bar caps-bar-${variant}`} to={to} onClick={onClick}>
        {children}
      </Link>
    )
  return (
    <button className={`caps-bar caps-bar-${variant}`} onClick={onClick}>
      {children}
    </button>
  )
}

export function Chip({ selected, children, onClick }: { selected?: boolean; children: ReactNode; onClick?: () => void }) {
  return (
    <button type="button" className={`chip ${selected ? 'is-selected' : ''}`} aria-pressed={!!selected} onClick={onClick}>
      {selected && <Icon name="check" size={14} strokeWidth={3} />}
      {children}
    </button>
  )
}

export function ChipGroup({ options, initial = [], single }: { options: string[]; initial?: string[]; single?: boolean }) {
  const [sel, setSel] = useState<string[]>(initial)
  return (
    <div className="chip-group">
      {options.map((o) => (
        <Chip key={o} selected={sel.includes(o)} onClick={() => setSel((s) => (single ? [o] : s.includes(o) ? s.filter((x) => x !== o) : [...s, o]))}>
          {o}
        </Chip>
      ))}
    </div>
  )
}

export function Pill({ children }: { children: ReactNode }) {
  return <span className="pill">{children}</span>
}

export function AdSlot({ size }: { size: 'leaderboard' | 'rectangle' | 'skyscraper' | 'mobile' }) {
  const dims = { leaderboard: '728 × 90', rectangle: '300 × 250', skyscraper: '300 × 600', mobile: '320 × 100' }[size]
  return (
    <div className={`ad-slot ad-${size}`} aria-label="Advertisement">
      <span className="caps">Advertisement</span>
      <span>{dims}</span>
    </div>
  )
}

export function Avatar({ src, size = 52, verified }: { src: string; size?: number; verified?: boolean }) {
  return (
    <span className="avatar" style={{ width: size, height: size }}>
      <img src={src} alt="" />
      {verified && (
        <span className="avatar-verified">
          <Icon name="check" size={Math.round(size * 0.15)} strokeWidth={3} />
        </span>
      )}
    </span>
  )
}

/** Card/Outing: member outing (catch) card on the map rail and in articles. */
export function OutingCard({
  outing,
  showNumber = true,
  onOpen,
  onReplicate,
  meta,
  titleOverride,
  speciesOverride,
  avatarOverride,
  photosOverride,
  liked: likedProp,
}: {
  outing: Outing
  showNumber?: boolean
  onOpen?: () => void
  onReplicate?: () => void
  meta?: string
  titleOverride?: string
  speciesOverride?: string
  avatarOverride?: string
  photosOverride?: (string | null)[]
  liked?: boolean
}) {
  const m = members[outing.member]
  const [liked, setLiked] = useState(!!likedProp)
  const [shared, setShared] = useState(false)
  const photos = photosOverride ?? outing.photos.slice(0, 2).map((p) => p.src)
  return (
    <article className="card-outing">
      <button className="card-outing-hit" onClick={onOpen} aria-label={`Open ${titleOverride ?? outing.title}`}>
        <div className="card-outing-head">
          {showNumber && <span className="num-badge">{outing.num}</span>}
          <Avatar src={avatarOverride ?? m.avatar} />
          <h3 className="card-title">{titleOverride ?? outing.title}</h3>
          <span className="species">
            <Icon name="fish" size={14} /> {speciesOverride ?? outing.species}
          </span>
          <span className="card-meta">{meta ?? `${outing.when} · ${m.short}`}</span>
        </div>
        <div className="card-outing-photos">
          {photos.map((p, i) => (p ? <img key={i} src={p} alt="" loading="lazy" /> : <span key={i} className="photo-empty" />))}
        </div>
      </button>
      <div className="card-actions">
        <button onClick={() => setLiked((v) => !v)} className={liked ? 'is-on' : ''}>
          <Icon name="heart" size={15} /> {liked ? 'Liked' : 'Like'}
        </button>
        <button onClick={onReplicate}>
          <Icon name="replicate" size={15} /> Replicate
        </button>
        <button
          onClick={() => {
            setShared(true)
            setTimeout(() => setShared(false), 1400)
          }}
        >
          <Icon name="share" size={15} /> {shared ? 'Copied' : 'Share'}
        </button>
      </div>
    </article>
  )
}

/** Card/Gear: affiliate gear card with SHOP link. */
export function GearCard({ g, num, onOpen }: { g: Gear; num?: number; onOpen?: () => void }) {
  return (
    <article className="card-gear">
      {num != null && <span className="num-badge">{num}</span>}
      <button className="card-gear-photo" onClick={onOpen} aria-label={`Details for ${g.name}`}>
        <img src={g.photo} alt="" loading="lazy" />
      </button>
      <div className="card-gear-body">
        <h3>{g.name}</h3>
        <p className="muted">{g.blurb}</p>
        <div className="card-gear-foot">
          <strong>{g.price}</strong>
          <a className="shop-link" href={g.url} target="_blank" rel="sponsored noopener noreferrer">
            Shop <Icon name="external" size={11} strokeWidth={3} />
          </a>
        </div>
      </div>
    </article>
  )
}

export function AddCatchCard({ onClick }: { onClick: () => void }) {
  return (
    <button className="card-add" onClick={onClick}>
      <span>Show your catch!</span>
      <span className="plus-circle">
        <Icon name="plus" size={26} strokeWidth={3} />
      </span>
      <span>Add your photos</span>
    </button>
  )
}

/** Card/Listing: guide, lodging or food listing. */
export function ListingCard({ p, selected, onToggle }: { p: Place; selected?: boolean; onToggle?: () => void }) {
  return (
    <article className={`card-listing ${selected ? 'is-selected' : ''}`}>
      <img src={p.photo} alt="" loading="lazy" />
      <div>
        <span className="micro">{p.kind} · Fort Smith</span>
        <h3>{p.name}</h3>
        <p className="muted">{p.blurb}</p>
        <p className="card-listing-meta">{p.meta}</p>
      </div>
      {onToggle && (
        <button className={`listing-toggle ${selected ? 'is-on' : ''}`} onClick={onToggle} aria-pressed={!!selected}>
          <Icon name={selected ? 'check' : 'plus'} size={16} strokeWidth={3} />
          <span className="visually-hidden">{selected ? 'Remove' : 'Add'}</span>
        </button>
      )}
    </article>
  )
}

/** Card/Featured article: photo card with caption and dots, auto-advances. */
export function FeaturedCarousel({ startAt = 0, compact }: { startAt?: number; compact?: boolean }) {
  const [i, setI] = useState(startAt)
  const a = articles[i % articles.length]
  return (
    <div className={`featured ${compact ? 'is-compact' : ''}`}>
      <Link to={a.id === 'godfather' ? '/' : '/'} className="featured-link">
        <img src={a.photo} alt="" />
        <div className="featured-shade" />
        <div className="featured-text">
          <span className="caps">Featured article</span>
          <h3>{a.title}</h3>
        </div>
      </Link>
      <div className="featured-dots">
        {articles.map((x, k) => (
          <button key={x.id} className={k === i % articles.length ? 'is-on' : ''} onClick={() => setI(k)} aria-label={`Show article ${k + 1}`} />
        ))}
      </div>
    </div>
  )
}

export function Toast({ children, onClose }: { children: ReactNode; onClose?: () => void }) {
  return (
    <div className="toast" role="status">
      {children}
      {onClose && (
        <button className="toast-close" onClick={onClose} aria-label="Dismiss">
          <Icon name="close" size={16} />
        </button>
      )}
    </div>
  )
}
