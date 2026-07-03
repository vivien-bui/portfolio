import { useReveal } from './hooks'

const METHOD = [
  {
    n: 'i',
    title: 'Find the fault line',
    body: 'Every culture has a crack people already argue about — coriander genetics, chicken vs cheese, whose summer it is. I find the one your brand can stand on.',
  },
  {
    n: 'ii',
    title: 'Build the platform',
    body: 'Not a post — a position. A limited run, an election, a partnership: something with stakes, sides and a reason for the press to pick up the phone.',
  },
  {
    n: 'iii',
    title: 'Let it catch fire',
    body: 'Then feed the flames in real time: seeding, reactive social, earned TV — and the nerve to auction the last pack when the country starts bidding.',
  },
]

export default function About() {
  const rootRef = useReveal()
  return (
    <section className="about" id="about" ref={rootRef}>
      <div className="wrap">
        <p className="kicker rv" style={{ '--i': 0 }}>About — the strategist</p>
        <h2 className="about-line rv" style={{ '--i': 1 }}>
          Brands don’t need more content.
        </h2>
        <h2 className="about-line about-line--em rv" style={{ '--i': 2 }}>
          They need a <em>side to take.</em>
        </h2>
        <p className="about-lede rv" style={{ '--i': 3 }}>
          I’m Vivien — a creative strategist working across snacks, beverages, beauty and
          fashion. My campaigns don’t interrupt culture; they start the conversation culture
          has, then hand the brand the microphone.
        </p>

        <div className="method">
          {METHOD.map((m, i) => (
            <div className="method-card glass rv" style={{ '--i': i + 1 }} key={m.n}>
              <span className="method-n">{m.n}.</span>
              <h3>{m.title}</h3>
              <p>{m.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
