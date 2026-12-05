import { PrivacyNotice, usePrivacyNotice } from '../core/privacy/PrivacyNotice'
import { Container } from '../components/ui'
import { forms } from '../forms'

const allForms = Object.values(forms)
const fieldNames = ['valittu palvelu', 'auton merkki ja malli', 'toivottu ajankohta', 'nimi', 'puhelinnumero', 'sähköposti', 'lisätiedot']

export function Privacy() {
  const notice = usePrivacyNotice(allForms, fieldNames)
  return (
    <>
      <section className="bg-carbon text-foam">
        <Container className="py-14 sm:py-16">
          <p className="eyebrow text-mist">VIP-Autofix</p>
          <h1 className="display-xl mt-5">{notice.title}</h1>
        </Container>
      </section>
      <section className="on-light bg-hall">
        <Container className="py-14 sm:py-16">
          <PrivacyNotice
            forms={allForms}
            fieldNames={fieldNames}
            className="max-w-3xl space-y-4 text-[1.05rem] text-carbon"
            headingClassName="display-sm mt-10"
            listClassName="list-disc space-y-1 pl-6"
            linkClassName="text-link"
          />
        </Container>
      </section>
    </>
  )
}
