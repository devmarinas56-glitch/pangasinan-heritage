<template>
  <div>
    <!-- Page hero -->
    <section class="page-hero" aria-labelledby="contact-heading">
      <div class="container page-hero__content">
        <AtomBaseTypography as="span" variant="overline" color="muted">Get in Touch</AtomBaseTypography>
        <AtomBaseTypography as="h1" id="contact-heading" variant="display-lg" color="on-dark">
          Contact the Tourism Office
        </AtomBaseTypography>
        <AtomBaseTypography as="p" variant="body-lg" color="on-dark" style="opacity:0.85">
          Have questions about visiting Pangasinan? We're here to help you plan the perfect trip.
        </AtomBaseTypography>
      </div>
    </section>

    <section class="section" aria-labelledby="contact-form-heading">
      <div class="container contact-grid">
        <!-- Contact form -->
        <div class="contact-form-wrapper">
          <AtomBaseTypography as="h2" id="contact-form-heading" variant="h3" style="margin-bottom:var(--space-6)">
            Send us a Message
          </AtomBaseTypography>

          <form
            class="contact-form"
            novalidate
            @submit.prevent="onSubmit"
            aria-label="Contact form"
          >
            <!-- Name -->
            <div class="form-group">
              <label class="form-label" for="contact-name">
                Full Name <span aria-hidden="true" class="required-mark">*</span>
              </label>
              <input
                id="contact-name"
                v-model="form.name"
                type="text"
                class="form-input"
                :class="{ 'form-input--error': errors.name }"
                autocomplete="name"
                required
                :aria-describedby="errors.name ? 'name-error' : undefined"
                :aria-invalid="errors.name ? 'true' : undefined"
                placeholder="Juan dela Cruz"
              />
              <p v-if="errors.name" id="name-error" class="form-error" role="alert">
                {{ errors.name }}
              </p>
            </div>

            <!-- Email -->
            <div class="form-group">
              <label class="form-label" for="contact-email">
                Email Address <span aria-hidden="true" class="required-mark">*</span>
              </label>
              <input
                id="contact-email"
                v-model="form.email"
                type="email"
                class="form-input"
                :class="{ 'form-input--error': errors.email }"
                autocomplete="email"
                required
                :aria-describedby="errors.email ? 'email-error' : undefined"
                :aria-invalid="errors.email ? 'true' : undefined"
                placeholder="juan@example.com"
              />
              <p v-if="errors.email" id="email-error" class="form-error" role="alert">
                {{ errors.email }}
              </p>
            </div>

            <!-- Subject -->
            <div class="form-group">
              <label class="form-label" for="contact-subject">Subject</label>
              <input
                id="contact-subject"
                v-model="form.subject"
                type="text"
                class="form-input"
                placeholder="Tour inquiry, Guided visit…"
              />
            </div>

            <!-- Message -->
            <div class="form-group">
              <label class="form-label" for="contact-message">
                Message <span aria-hidden="true" class="required-mark">*</span>
              </label>
              <textarea
                id="contact-message"
                v-model="form.message"
                class="form-input form-textarea"
                :class="{ 'form-input--error': errors.message }"
                required
                rows="5"
                :aria-describedby="errors.message ? 'message-error' : undefined"
                :aria-invalid="errors.message ? 'true' : undefined"
                placeholder="Tell us how we can help…"
              />
              <p v-if="errors.message" id="message-error" class="form-error" role="alert">
                {{ errors.message }}
              </p>
            </div>

            <!-- Submit -->
            <AtomBaseButton
              type="submit"
              variant="primary"
              size="lg"
              :loading="submitting"
              :disabled="submitting"
              block
            >
              {{ submitting ? 'Sending…' : 'Send Message' }}
            </AtomBaseButton>

            <!-- Success message -->
            <div
              v-if="submitted"
              class="form-success"
              role="status"
              aria-live="polite"
            >
              ✅ Thank you! We'll get back to you within 1–2 business days.
            </div>
          </form>
        </div>

        <!-- Info panel -->
        <aside class="contact-info" aria-label="Contact information">
          <AtomBaseTypography as="h2" variant="h3" style="margin-bottom:var(--space-6)">
            Visit Our Office
          </AtomBaseTypography>

          <div class="contact-info__items">
            <div v-for="info in contactDetails" :key="info.label" class="contact-info__item">
              <span class="contact-info__icon" aria-hidden="true">
                <AtomBaseIcon :name="info.icon" size="md" :decorative="true" />
              </span>
              <div>
                <AtomBaseTypography as="p" variant="label" color="muted">{{ info.label }}</AtomBaseTypography>
                <AtomBaseTypography as="p" variant="body-md">
                  <a v-if="info.href" :href="info.href" style="color:inherit">{{ info.value }}</a>
                  <span v-else>{{ info.value }}</span>
                </AtomBaseTypography>
              </div>
            </div>
          </div>

          <!-- Office hours -->
          <div class="contact-hours">
            <AtomBaseTypography as="h3" variant="h4" style="margin-bottom:var(--space-3)">
              Office Hours
            </AtomBaseTypography>
            <table class="hours-table" aria-label="Office hours">
              <tbody>
                <tr v-for="h in hours" :key="h.day">
                  <td class="hours-table__day">{{ h.day }}</td>
                  <td>{{ h.time }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </aside>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const form = reactive({ name: '', email: '', subject: '', message: '' })
const errors = reactive({ name: '', email: '', message: '' })
const submitting = ref(false)
const submitted = ref(false)

const contactDetails = [
  { label: 'Address',   icon: 'map-pin'   as const, value: 'Capitol Building, Lingayen, Pangasinan 2401', href: '' },
  { label: 'Phone',     icon: 'phone'     as const, value: '(075) 555-0000', href: 'tel:+6375555-0000' },
  { label: 'Email',     icon: 'mail'      as const, value: 'tourism@pangasinan.gov.ph', href: 'mailto:tourism@pangasinan.gov.ph' },
]

const hours = [
  { day: 'Monday – Friday',  time: '8:00 AM – 5:00 PM' },
  { day: 'Saturday',         time: '9:00 AM – 12:00 PM' },
  { day: 'Sunday / Holiday', time: 'Closed' },
]

function validate() {
  errors.name    = form.name.trim()    ? '' : 'Full name is required.'
  errors.email   = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? '' : 'A valid email address is required.'
  errors.message = form.message.trim() ? '' : 'Message is required.'
  return !errors.name && !errors.email && !errors.message
}

async function onSubmit() {
  if (!validate()) return
  submitting.value = true
  // Simulate async send
  await new Promise(r => setTimeout(r, 1200))
  submitting.value = false
  submitted.value  = true
  Object.assign(form, { name: '', email: '', subject: '', message: '' })
}

useHead({ title: 'Contact – Pangasinan Heritage' })
</script>

<style scoped>
.page-hero {
  padding-block: calc(var(--header-height) + var(--space-12)) var(--space-16);
  background: linear-gradient(135deg, var(--color-primary-dark) 0%, var(--color-primary) 100%);
}
.page-hero__content {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  max-width: 44rem;
}

.section { padding-block: var(--space-16); }

.contact-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-10);
}
@media (min-width: 768px) {
  .contact-grid { grid-template-columns: 1.2fr 1fr; }
}

/* ── Form styles ──────────────────────────────────── */
.contact-form { display: flex; flex-direction: column; gap: var(--space-5); }

.form-group { display: flex; flex-direction: column; gap: var(--space-2); }

.form-label {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  color: var(--color-text-primary);
}

.required-mark { color: var(--color-error); margin-left: 2px; }

.form-input {
  width: 100%;
  padding: var(--space-3) var(--space-4);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  font-family: var(--font-body);
  font-size: var(--text-base);
  color: var(--color-text-primary);
  background: var(--color-surface);
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
  min-height: 2.75rem;
}

.form-input:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(13, 110, 94, 0.2);
}

.form-input--error { border-color: var(--color-error); }

.form-textarea { resize: vertical; min-height: 8rem; }

.form-error {
  font-size: var(--text-sm);
  color: var(--color-error);
  display: flex;
  align-items: center;
  gap: var(--space-1);
}

.form-success {
  background: #e8f5e9;
  color: var(--color-success);
  border: 1px solid #a5d6a7;
  border-radius: var(--radius-md);
  padding: var(--space-4);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
}

/* ── Info panel ───────────────────────────────────── */
.contact-info__items {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  margin-bottom: var(--space-8);
}
.contact-info__item {
  display: flex;
  gap: var(--space-3);
  align-items: flex-start;
}
.contact-info__icon {
  width: 2.5rem;
  height: 2.5rem;
  background: var(--color-primary-light);
  color: var(--color-primary);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.contact-hours {
  background: var(--color-surface-alt);
  border-radius: var(--radius-xl);
  padding: var(--space-5);
}

.hours-table { width: 100%; border-collapse: collapse; }
.hours-table tr { border-bottom: 1px solid var(--color-border); }
.hours-table tr:last-child { border-bottom: none; }
.hours-table td { padding: var(--space-2) 0; font-size: var(--text-sm); }
.hours-table__day { color: var(--color-text-muted); width: 50%; }
</style>
