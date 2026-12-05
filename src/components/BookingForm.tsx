/**
 * "Varaa pesuaika" – the booking / price request form. Logic, validation, accessibility and the
 * demo/live transport come from core/forms (useForm); this file is the VIP-Autofix design:
 * service chips, few required fields (phone is how the owner confirms a time), other contact
 * methods always next to the form.
 */
import { ErrorSummary, FieldError, FormStatusMessage, Honeypot } from '../core/forms/components'
import type { FieldSpec, FormValues } from '../core/forms/types'
import { useForm, type FormController } from '../core/forms/useForm'
import { site } from '../core/runtime'
import { bookingForm } from '../forms'
import { Arrow } from './ui'

const inputClass =
  'mt-2 block w-full rounded-lg border-2 border-line bg-white px-4 py-3 text-[1.0625rem] text-carbon placeholder:text-steel/70 transition-colors focus:border-carbon focus:outline-none focus-visible:shadow-[0_0_0_4px_var(--color-signal)] aria-[invalid=true]:border-[#b3261e]'

const hints: Record<string, string> = {
  auto: 'Esim. Toyota Corolla farmari tai Mercedes Sprinter',
  ajankohta: 'Esim. tiistaina aamupäivällä tai ensi lauantaina',
  message: 'Esim. koiran karvoja takapenkillä tai tahra kuljettajan istuimessa',
}

const errorClass = 'mt-2 text-[0.95rem] font-bold text-[#b3261e]'

function Label({ field, htmlFor }: { field: FieldSpec; htmlFor?: string }) {
  const Tag = htmlFor ? 'label' : 'span'
  return (
    <Tag htmlFor={htmlFor} className="text-[1.02rem] font-extrabold [font-variation-settings:'wdth'_90]">
      {field.label}
      {field.required ? (
        <span aria-hidden="true"> *</span>
      ) : (
        <span className="ml-2 text-sm font-normal text-steel">(vapaaehtoinen)</span>
      )}
    </Tag>
  )
}

function Chips({ form, field }: { form: FormController; field: FieldSpec }) {
  return (
    <fieldset>
      <legend className="mb-3">
        <Label field={field} />
        {field.required ? <span className="sr-only"> (pakollinen)</span> : null}
      </legend>
      <div className="grid grid-cols-1 gap-2.5 min-[440px]:grid-cols-2 xl:grid-cols-3">
        {field.options?.map((o) => (
          <label
            key={o.value}
            className="flex min-h-12 items-center gap-3 rounded-lg border-2 border-line bg-white px-3.5 py-2.5 text-[0.98rem] leading-snug font-semibold transition-colors hover:border-carbon/60 has-[:checked]:border-carbon has-[:checked]:bg-carbon has-[:checked]:text-foam"
          >
            <input {...form.option(field.name, o.value)} className="chip-check" />
            {o.label}
          </label>
        ))}
      </div>
      <FieldError form={form} name={field.name} className={errorClass} />
    </fieldset>
  )
}

function TextField({ form, field, wide }: { form: FormController; field: FieldSpec; wide?: boolean }) {
  const props = form.input(field.name)
  const hint = hints[field.name]
  const hintId = `${props.id}-hint`
  const describedBy = [hint ? hintId : null, props['aria-describedby']].filter(Boolean).join(' ') || undefined
  return (
    <div className={wide ? 'sm:col-span-2' : ''}>
      <Label field={field} htmlFor={props.id} />
      {hint ? (
        <p id={hintId} className="mt-1 text-[0.95rem] text-steel">
          {hint}
        </p>
      ) : null}
      {field.type === 'textarea' ? (
        <textarea {...props} aria-describedby={describedBy} rows={4} className={inputClass} />
      ) : (
        <input {...props} aria-describedby={describedBy} className={inputClass} />
      )}
      <FieldError form={form} name={field.name} className={errorClass} />
    </div>
  )
}

export function BookingForm({ initialValues, headingId = 'varaa-otsikko' }: { initialValues?: Partial<FormValues>; headingId?: string }) {
  const form = useForm(bookingForm, { initialValues })
  const f = (name: string) => form.visibleFields.find((x) => x.name === name)!

  return (
    <form {...form.formProps} aria-labelledby={headingId} className="min-w-0 space-y-8">
      <ErrorSummary
        form={form}
        heading="Tarkista nämä kohdat:"
        className="rounded-lg border-2 border-[#b3261e] bg-white p-5 [&_a]:font-bold [&_a]:text-[#b3261e] [&_a]:underline [&_li]:mt-1 [&_p]:text-lg [&_p]:font-extrabold [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5"
      />
      <p className="text-[0.95rem] text-steel">Tähdellä (*) merkityt kohdat ovat pakollisia.</p>
      <Chips form={form} field={f('palvelu')} />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField form={form} field={f('auto')} />
        <TextField form={form} field={f('ajankohta')} />
        <TextField form={form} field={f('name')} />
        <TextField form={form} field={f('phone')} />
        <TextField form={form} field={f('email')} wide />
        <TextField form={form} field={f('message')} wide />
      </div>
      <Honeypot form={form} />
      <div className="flex flex-wrap items-center gap-5">
        <button {...form.submitProps} className="btn btn-carbon disabled:opacity-60">
          {form.isSubmitting ? 'Lähetetään…' : 'Lähetä aikapyyntö'}
          <Arrow />
        </button>
        <p className="text-[0.95rem] text-steel">Nopeimmin puhelimella: {site.business.phone}</p>
      </div>
      <FormStatusMessage form={form} className="form-status" />
    </form>
  )
}
