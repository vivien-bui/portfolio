import { useReveal, useMagnetic } from './hooks'

export default function Contact() {
  const rootRef = useReveal()
  const magRef = useMagnetic(0.3, 110)
  return (
    <section className="contact" id="contact" ref={rootRef}>
      <div className="wrap contact-inner">
        <p className="kicker rv" style={{ '--i': 0 }}>Contact — currently taking contract roles</p>
        <h2 className="rv" style={{ '--i': 1 }}>
          Let’s start the <em>next argument.</em>
        </h2>
        <p className="contact-lede rv" style={{ '--i': 2 }}>
          Agencies, brands, and anyone with a fault line worth standing on.
        </p>
        <div className="contact-cta rv" style={{ '--i': 3 }}>
          <a
            className="btn-glass btn-big"
            href="mailto:phuongvivien@gmail.com"
            ref={magRef}
            data-cursor-label="Say hi"
          >
            phuongvivien@gmail.com
          </a>
        </div>
      </div>
    </section>
  )
}
