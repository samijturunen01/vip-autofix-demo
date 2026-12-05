import { Container, CtaBand, PageHero, CallButton } from '../components/ui'
import { WorkGallery } from '../components/WorkGallery'

export function Work() {
  return (
    <>
      <PageHero
        eyebrow="Työnäytteet"
        title="Autoja suoraan VIP-Autofixin hallista"
        lead="Kaikki kuvat ovat VIP-Autofixin omia: asiakkaiden henkilö- ja pakettiautoja pesun ja puhdistuksen jälkeen. Rekisterikilvet on sumennettu."
      >
        <CallButton location="work_hero" />
      </PageHero>
      <section aria-label="Kuvagalleria" className="on-light bg-hall">
        <Container className="py-16 sm:py-20">
          <WorkGallery />
        </Container>
      </section>
      <CtaBand location="work_end" title="Seuraavaksi sinun autosi?" />
    </>
  )
}
