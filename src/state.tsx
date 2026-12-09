import { createContext, useContext, useState, type ReactNode } from 'react'
import { ME_POINTS } from './data'

export type Draft = {
  name: string
  where: string
  dates: string
  party: string
  basedOn?: string
  visibility: string
}

type DemoState = {
  member: boolean
  setMember: (v: boolean) => void
  points: number
  posted: boolean
  draft: Draft
  setDraft: (d: Partial<Draft>) => void
  post: () => void
  reset: () => void
  joinOpen: boolean
  openJoin: (next?: string) => void
  closeJoin: () => void
  joinNext: string
}

const defaultDraft: Draft = {
  name: 'Saturday Dreaming',
  where: 'Bighorn River · Fort Smith, MT',
  dates: 'Oct 24–25, 2026',
  party: 'With friends',
  visibility: 'Everyone',
}

const Ctx = createContext<DemoState | null>(null)

const load = <T,>(k: string, d: T): T => {
  try {
    const v = sessionStorage.getItem(k)
    return v ? (JSON.parse(v) as T) : d
  } catch {
    return d
  }
}
const save = (k: string, v: unknown) => {
  try {
    sessionStorage.setItem(k, JSON.stringify(v))
  } catch {
    /* ignore */
  }
}

export function DemoProvider({ children }: { children: ReactNode }) {
  const [member, setMemberS] = useState<boolean>(() => load('fs.member', false))
  const [posted, setPosted] = useState<boolean>(() => load('fs.posted', false))
  const [draft, setDraftS] = useState<Draft>(() => load('fs.draft', defaultDraft))
  const [joinOpen, setJoinOpen] = useState(false)
  const [joinNext, setJoinNext] = useState('/create/1')

  const setMember = (v: boolean) => {
    setMemberS(v)
    save('fs.member', v)
  }
  const setDraft = (d: Partial<Draft>) =>
    setDraftS((p) => {
      const n = { ...p, ...d }
      save('fs.draft', n)
      return n
    })
  const post = () => {
    setPosted(true)
    save('fs.posted', true)
  }
  const reset = () => {
    setMember(false)
    setPosted(false)
    save('fs.posted', false)
    setDraftS(defaultDraft)
    save('fs.draft', defaultDraft)
  }

  return (
    <Ctx.Provider
      value={{
        member,
        setMember,
        points: ME_POINTS + (posted ? 150 : 0),
        posted,
        draft,
        setDraft,
        post,
        reset,
        joinOpen,
        joinNext,
        openJoin: (next = '/create/1') => {
          setJoinNext(next)
          setJoinOpen(true)
        },
        closeJoin: () => setJoinOpen(false),
      }}
    >
      {children}
    </Ctx.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useDemo() {
  const c = useContext(Ctx)
  if (!c) throw new Error('DemoProvider missing')
  return c
}
