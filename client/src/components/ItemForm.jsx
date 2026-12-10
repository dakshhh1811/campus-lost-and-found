import { useState } from 'react'
import { createItem } from '../api/itemsApi'

const emptyForm = {
  title: '',
  description: '',
  type: '',
  location: '',
  contact: '',
}

function ItemForm({ onCreated }) {
  const [form, setForm] = useState(emptyForm)
  const [fieldErrors, setFieldErrors] = useState({})
  const [apiError, setApiError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setFieldErrors((current) => ({ ...current, [name]: '' }))
    setApiError(null)
  }

  function validateForm() {
    const errors = {}

    if (!form.title.trim()) errors.title = 'Enter an item title.'
    if (!form.type) errors.type = 'Choose whether the item was lost or found.'
    if (!form.location.trim()) errors.location = 'Enter where the item was lost or found.'
    if (!form.contact.trim()) errors.contact = 'Enter contact information.'

    return errors
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setApiError(null)
    const errors = validateForm()
    setFieldErrors(errors)

    if (Object.keys(errors).length > 0) return

    setSubmitting(true)

    try {
      await createItem({
        ...form,
        title: form.title.trim(),
        description: form.description.trim(),
        location: form.location.trim(),
        contact: form.contact.trim(),
      })
      setForm(emptyForm)
      setFieldErrors({})
      onCreated()
    } catch (requestError) {
      const responseData = requestError.response?.data
      const errorsFromApi = Array.isArray(responseData?.errors)
        ? responseData.errors
        : responseData?.errors && typeof responseData.errors === 'object'
          ? Object.values(responseData.errors).map((error) => error.message || error)
          : []

      setApiError({
        message: responseData?.message || 'We could not post this item. Please try again.',
        details: errorsFromApi,
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <details className="item-form-panel">
      <summary>
        <span>Post a lost or found item</span>
        <span className="item-form-hint">Share a report with the campus</span>
      </summary>
      <form className="item-form" noValidate onSubmit={handleSubmit}>
        {apiError && (
          <div className="form-feedback form-feedback--error" role="alert">
            <strong>{apiError.message}</strong>
            {apiError.details.length > 0 && (
              <ul>
                {apiError.details.map((message, index) => <li key={`${message}-${index}`}>{message}</li>)}
              </ul>
            )}
          </div>
        )}

        <div className="item-form-grid">
          <label className="form-field">
            <span>Title <b aria-hidden="true">*</b></span>
            <input
              name="title"
              value={form.title}
              onChange={updateField}
              aria-invalid={Boolean(fieldErrors.title)}
              aria-describedby={fieldErrors.title ? 'item-title-error' : undefined}
              required
            />
            {fieldErrors.title && <small className="field-error" id="item-title-error">{fieldErrors.title}</small>}
          </label>

          <label className="form-field">
            <span>Type <b aria-hidden="true">*</b></span>
            <select
              name="type"
              value={form.type}
              onChange={updateField}
              aria-invalid={Boolean(fieldErrors.type)}
              aria-describedby={fieldErrors.type ? 'item-type-error' : undefined}
              required
            >
              <option value="">Choose a type</option>
              <option value="lost">Lost</option>
              <option value="found">Found</option>
            </select>
            {fieldErrors.type && <small className="field-error" id="item-type-error">{fieldErrors.type}</small>}
          </label>

          <label className="form-field form-field--wide">
            <span>Description <small>(optional)</small></span>
            <textarea
              name="description"
              value={form.description}
              onChange={updateField}
              rows="3"
            />
          </label>

          <label className="form-field">
            <span>Location <b aria-hidden="true">*</b></span>
            <input
              name="location"
              value={form.location}
              onChange={updateField}
              aria-invalid={Boolean(fieldErrors.location)}
              aria-describedby={fieldErrors.location ? 'item-location-error' : undefined}
              required
            />
            {fieldErrors.location && <small className="field-error" id="item-location-error">{fieldErrors.location}</small>}
          </label>

          <label className="form-field">
            <span>Contact <b aria-hidden="true">*</b></span>
            <input
              name="contact"
              value={form.contact}
              onChange={updateField}
              aria-invalid={Boolean(fieldErrors.contact)}
              aria-describedby={fieldErrors.contact ? 'item-contact-error' : undefined}
              required
            />
            {fieldErrors.contact && <small className="field-error" id="item-contact-error">{fieldErrors.contact}</small>}
          </label>
        </div>

        <div className="form-actions">
          <p>Fields marked <b>*</b> are required.</p>
          <button className="submit-item-button" type="submit" disabled={submitting}>
            {submitting ? 'Posting…' : 'Post item'}
          </button>
        </div>
      </form>
    </details>
  )
}

export default ItemForm