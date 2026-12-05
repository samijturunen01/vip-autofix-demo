import { Link } from 'react-router'
import { PlateBadge } from '../components/brand'
import { Arrow, CallButton, Container } from '../components/ui'

export function NotFound() {
  return (
    <section className="relative overflow-hidden bg-carbon text-foam">
      <Container className="grid min-h-[70vh] items-center gap-10 py-20 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="eyebrow text-mist">Virhe 404</p>
          <h1 className="display-xl mt-5">Tämä sivu meni pesuun.</h1>
          <p className="lead mt-6 max-w-xl text-mist">Hakemaasi sivua ei löytynyt. Palaa etusivulle, katso hinnasto – tai soita suoraan, niin varataan auton pesuaika.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/" className="btn btn-signal">
              Etusivulle <Arrow />
            </Link>
            <Link to="/hinnasto" className="btn btn-line">
              Hinnasto
            </Link>
            <CallButton location="404" className="btn btn-line" />
          </div>
        </div>
        <div className="hidden justify-center lg:flex">
          <PlateBadge top="SIVUA EI LÖYTYNYT" className="rotate-[-6deg] text-[3rem]" />
        </div>
      </Container>
    </section>
  )
}
