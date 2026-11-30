<script setup>
import { computed, onBeforeUnmount, reactive, ref } from 'vue'
import { useProfile } from '@/composables/useProfile'

const { site } = useProfile()
const config = site.contact || {}
const scriptUrl = import.meta.env.VITE_CONTACT_SCRIPT_URL || config.scriptUrl || ''

const requiredFields = ['nama', 'email', 'alamat', 'deskripsi']
const form = reactive({ nama: '', email: '', alamat: '', deskripsi: '', keperluan: '' })
const touched = reactive({ nama: false, email: false, alamat: false, deskripsi: false, keperluan: false })

const status = ref('idle')
const feedback = ref({ type: '', text: '' })
const shakeField = ref('')

let shakeTimer = null
let resetTimer = null
let requestTimer = null
let requestCount = 0

const emailValid = computed(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
const filled = computed(() => requiredFields.every((key) => form[key].trim().length > 0))
const canSubmit = computed(() => (status.value === 'idle' || status.value === 'error') && filled.value && emailValid.value)

const buttonLabel = computed(() => ({
  idle: 'Kirim pesan',
  loading: 'Mengirim...',
  success: 'Terkirim',
  error: 'Coba lagi',
}[status.value]))

function invalid(key) {
  if (!touched[key]) return false
  if (!form[key].trim()) return true
  return key === 'email' && !emailValid.value
}

function touch(key) {
  // Setelah pesan dikirim, kolom kosong bukan lagi "Error shake" — cukup tampil normal.
  if (status.value === 'loading' || status.value === 'success') return
  touched[key] = true
  if (invalid(key)) shake(key)
}

function resetFieldState() {
  clearTimeout(shakeTimer)
  shakeField.value = ''
  Object.keys(touched).forEach((key) => { touched[key] = false })
}

function shake(key) {
  shakeField.value = ''
  clearTimeout(shakeTimer)
  requestAnimationFrame(() => {
    shakeField.value = key
    shakeTimer = setTimeout(() => { shakeField.value = '' }, 520)
  })
}

function submit() {
  if (status.value !== 'idle' && status.value !== 'error') return

  requiredFields.forEach((key) => { touched[key] = true })
  if (!filled.value || !emailValid.value) {
    const firstEmpty = requiredFields.find((key) => !form[key].trim())
    shake(firstEmpty || 'email')
    feedback.value = { type: 'error', text: 'Lengkapi semua kolom wajib dengan format yang benar.' }
    return
  }

  if (!scriptUrl) {
    status.value = 'error'
    feedback.value = { type: 'error', text: 'Form belum dikonfigurasi. Silakan hubungi saya lewat email.' }
    return
  }

  feedback.value = { type: '', text: '' }
  status.value = 'loading'
  sendJsonp()
}

function sendJsonp() {
  const callbackName = `__portfolioContact_${++requestCount}`
  const params = new URLSearchParams({
    callback: callbackName,
    nama: form.nama.trim(),
    email: form.email.trim(),
    alamat: form.alamat.trim(),
    deskripsi: form.deskripsi.trim(),
    keperluan: form.keperluan.trim(),
  })

  let settled = false
  const script = document.createElement('script')

  function cleanup() {
    delete window[callbackName]
    script.remove()
    clearTimeout(requestTimer)
  }

  function fail(detail) {
    if (settled) return
    settled = true
    status.value = 'error'
    feedback.value = { type: 'error', text: detail || config.errorMessage || 'Pesan gagal dikirim.' }
    cleanup()
  }

  window[callbackName] = (response) => {
    if (settled) return
    settled = true
    if (response && response.ok) {
      status.value = 'success'
      feedback.value = { type: 'success', text: config.successMessage || 'Pesan berhasil dikirim.' }
      Object.keys(form).forEach((key) => { form[key] = '' })
      resetFieldState()
      clearTimeout(resetTimer)
      resetTimer = setTimeout(() => {
        if (status.value === 'success') status.value = 'idle'
      }, 4000)
    } else {
      status.value = 'error'
      feedback.value = { type: 'error', text: response?.error || config.errorMessage || 'Pesan gagal dikirim.' }
    }
    cleanup()
  }

  script.onerror = () => fail()
  requestTimer = setTimeout(() => fail('Permintaan habis. Silakan coba lagi.'), 12000)
  script.src = `${scriptUrl}${scriptUrl.includes('?') ? '&' : '?'}${params.toString()}`
  document.head.appendChild(script)
}

onBeforeUnmount(() => {
  clearTimeout(shakeTimer)
  clearTimeout(resetTimer)
  clearTimeout(requestTimer)
})
</script>

<template>
  <div class="card form-card" v-reveal>
    <div class="form-heading">
      <span class="eyebrow">{{ config.eyebrow }}</span>
      <h2>{{ config.title }}</h2>
      <p class="small muted">{{ config.subtitle }}</p>
    </div>

    <form novalidate @submit.prevent="submit">
      <div class="form-grid">
        <div class="field" :class="{ 'is-invalid': invalid('nama'), 'is-shaking': shakeField === 'nama' }">
          <label for="contact-nama">Nama <span class="required">*</span></label>
          <input
            id="contact-nama"
            v-model="form.nama"
            type="text"
            name="nama"
            autocomplete="name"
            placeholder="Nama lengkap Anda"
            :aria-invalid="invalid('nama')"
            @blur="touch('nama')"
          />
          <small v-if="invalid('nama')" class="field-error">Nama wajib diisi.</small>
        </div>

        <div class="field" :class="{ 'is-invalid': invalid('email'), 'is-shaking': shakeField === 'email' }">
          <label for="contact-email">Email <span class="required">*</span></label>
          <input
            id="contact-email"
            v-model="form.email"
            type="email"
            name="email"
            autocomplete="email"
            placeholder="nama@contoh.com"
            :aria-invalid="invalid('email')"
            @blur="touch('email')"
          />
          <small v-if="invalid('email')" class="field-error">Format email tidak valid.</small>
        </div>

        <div class="field field-full" :class="{ 'is-invalid': invalid('alamat'), 'is-shaking': shakeField === 'alamat' }">
          <label for="contact-alamat">Alamat <span class="required">*</span></label>
          <input
            id="contact-alamat"
            v-model="form.alamat"
            type="text"
            name="alamat"
            autocomplete="street-address"
            placeholder="Alamat lengkap Anda"
            :aria-invalid="invalid('alamat')"
            @blur="touch('alamat')"
          />
          <small v-if="invalid('alamat')" class="field-error">Alamat wajib diisi.</small>
        </div>

        <div class="field field-full">
          <label for="contact-keperluan">Keperluan <span class="optional">(opsional)</span></label>
          <input
            id="contact-keperluan"
            v-model="form.keperluan"
            type="text"
            name="keperluan"
            placeholder="Contoh: diskusi project"
          />
        </div>

        <div class="field field-full" :class="{ 'is-invalid': invalid('deskripsi'), 'is-shaking': shakeField === 'deskripsi' }">
          <label for="contact-deskripsi">Deskripsi <span class="required">*</span></label>
          <textarea
            id="contact-deskripsi"
            v-model="form.deskripsi"
            name="deskripsi"
            rows="5"
            placeholder="Ceritakan kebutuhan Anda..."
            :aria-invalid="invalid('deskripsi')"
            @blur="touch('deskripsi')"
          ></textarea>
          <small v-if="invalid('deskripsi')" class="field-error">Deskripsi wajib diisi.</small>
        </div>
      </div>

      <div class="form-actions">
        <button
          class="btn btn-primary submit-btn"
          type="submit"
          :class="`is-${status}`"
          :disabled="!canSubmit"
          :aria-busy="status === 'loading'"
        >
          <span v-if="status === 'loading'" class="spinner" aria-hidden="true"></span>
          <span v-else-if="status === 'success'" class="check" aria-hidden="true">&#10003;</span>
          <span>{{ buttonLabel }}</span>
        </button>

        <p v-if="feedback.text" class="feedback" :class="`is-${feedback.type}`" role="status">
          {{ feedback.text }}
        </p>
      </div>
    </form>
  </div>
</template>

<style scoped>
.form-card {
  margin-top: var(--space-7);
  padding: var(--space-6);
}

.form-heading h2 { margin-block: var(--space-2) var(--space-1); }

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-5);
  margin-top: var(--space-6);
}

.field-full { grid-column: 1 / -1; }

.field label {
  display: block;
  margin-bottom: var(--space-2);
  font-size: 0.875rem;
  font-weight: 600;
}

.required { color: #dc2626; }
.optional { color: var(--muted); font-weight: 400; }

.field input,
.field textarea {
  width: 100%;
  padding: 11px 14px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--bg);
  color: var(--text);
  transition: border-color var(--duration-fast) var(--ease), box-shadow var(--duration-fast) var(--ease);
}

.field textarea { resize: vertical; min-height: 120px; }

.field input::placeholder,
.field textarea::placeholder { color: var(--muted); opacity: 0.7; }

.field input:focus,
.field textarea:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-soft);
}

.field.is-invalid input,
.field.is-invalid textarea { border-color: #dc2626; }

.field-error {
  display: block;
  margin-top: var(--space-1);
  color: #dc2626;
  font-size: 0.75rem;
}

.field.is-shaking { animation: field-shake 480ms var(--ease); }

.form-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-4);
  margin-top: var(--space-6);
}

.submit-btn {
  min-width: 160px;
  transition: background-color 300ms var(--ease), color 300ms var(--ease), transform var(--duration-fast) var(--ease);
}

.submit-btn:disabled { cursor: not-allowed; opacity: 0.55; transform: none; }
.submit-btn.is-loading,
.submit-btn.is-success { opacity: 1; }
.submit-btn.is-loading { background: var(--primary); }
.submit-btn.is-success { background: #16a34a; color: #ffffff; }
.submit-btn.is-error { background: #dc2626; color: #ffffff; opacity: 1; }

.spinner {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.35);
  border-top-color: currentColor;
  border-radius: 50%;
  animation: spin 700ms linear infinite;
}

.check {
  display: grid;
  place-items: center;
  font-size: 1.1rem;
  animation: check-pop 350ms var(--ease);
}

.feedback {
  margin: 0;
  font-size: 0.875rem;
  animation: feedback-in 300ms var(--ease);
}

.feedback.is-success { color: #16a34a; }
.feedback.is-error { color: #dc2626; }

@keyframes spin { to { transform: rotate(360deg); } }

@keyframes check-pop {
  0% { transform: scale(0); opacity: 0; }
  70% { transform: scale(1.25); }
  100% { transform: scale(1); opacity: 1; }
}

@keyframes field-shake {
  0%, 100% { transform: translateX(0); }
  20%, 60% { transform: translateX(-7px); }
  40%, 80% { transform: translateX(7px); }
}

@keyframes feedback-in {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 640px) {
  .form-card { padding: var(--space-5); }
  .form-grid { grid-template-columns: 1fr; }
}
</style>
