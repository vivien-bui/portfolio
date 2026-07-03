import { useAtmoTint } from './hooks'

/* The ambient light the whole site lives inside. Blobs drift on their own,
   lean away from the pointer, and shift hue as you travel down the page.
   When a case study is being considered, its accent bleeds into the sky. */
export default function DreamField() {
  const tint = useAtmoTint()
  return (
    <>
      <div className="dream-field" aria-hidden="true">
        <div className="blob-wrap bw-honey"><div className="blob blob--honey" /></div>
        <div className="blob-wrap bw-apricot"><div className="blob blob--apricot" /></div>
        <div className="blob-wrap bw-lilac"><div className="blob blob--lilac" /></div>
        <div className="blob-wrap bw-violet"><div className="blob blob--violet" /></div>
        <div className="blob-wrap bw-rose"><div className="blob blob--rose" /></div>
        <div className={`atmo-tint${tint ? ' on' : ''}`} style={tint ? { '--tint': tint } : undefined} />
      </div>
      <div className="grain" aria-hidden="true" />
    </>
  )
}
