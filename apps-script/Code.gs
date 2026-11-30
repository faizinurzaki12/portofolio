/**
 * Apps Script backend untuk form kontak MyPortfolio.
 * Terima data dari website statis (JSONP via doGet) dan simpan ke Sheet pertama
 * (Sheet1) pada Spreadsheet yang sama. Tidak pernah membuat sheet baru.
 *
 * Langkah deploy & notifikasi HP ada di apps-script/README.md.
 */

const HEADERS = ['Timestamp', 'Nama', 'Email', 'Alamat', 'Deskripsi', 'Keperluan']
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Dipakai browser: script tag JSONP karena website statis berbeda origin.
 * Contoh: /exec?callback=__portfolioContact_1&nama=...&email=...
 */
function doGet(e) {
  const params = e && e.parameter ? e.parameter : {}

  try {
    const data = normalize(params)
    const error = validate(data)
    if (error) return jsonp(e, { ok: false, error })

    appendRow(data)
    safeNotify(data)
    return jsonp(e, { ok: true, message: 'Pesan berhasil dikirim.' })
  } catch (error) {
    return jsonp(e, { ok: false, error: 'Gagal menyimpan pesan: ' + error.message })
  }
}

/** Opsional: menerima POST (JSON atau form-urlencoded) dari client lain. */
function doPost(e) {
  try {
    const contents = e && e.postData ? e.postData.contents : ''
    let params = {}

    if (contents) {
      try {
        params = JSON.parse(contents)
      } catch (error) {
        params = parseQuery(contents)
      }
    }

    if (!Object.keys(params).length && e && e.parameter) params = e.parameter

    const data = normalize(params)
    const error = validate(data)
    if (error) return jsonResponse({ ok: false, error })

    appendRow(data)
    safeNotify(data)
    return jsonResponse({ ok: true, message: 'Pesan berhasil dikirim.' })
  } catch (error) {
    return jsonResponse({ ok: false, error: 'Gagal menyimpan pesan: ' + error.message })
  }
}

function normalize(params) {
  const value = (key) => String(params[key] == null ? '' : params[key]).trim()
  return {
    nama: value('nama'),
    email: value('email'),
    alamat: value('alamat'),
    deskripsi: value('deskripsi'),
    keperluan: value('keperluan'),
  }
}

function validate(data) {
  if (!data.nama) return 'Nama wajib diisi.'
  if (!data.email) return 'Email wajib diisi.'
  if (!EMAIL_PATTERN.test(data.email)) return 'Format email tidak valid.'
  if (!data.alamat) return 'Alamat wajib diisi.'
  if (!data.deskripsi) return 'Deskripsi wajib diisi.'
  return ''
}

/** Selalu pakai tab pertama (Sheet1); jangan pernah insertSheet. */
function getTargetSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet()
  const sheets = spreadsheet.getSheets()
  if (!sheets.length) throw new Error('Spreadsheet tidak memiliki sheet.')
  return sheets[0]
}

function appendRow(data) {
  const sheet = getTargetSheet()

  // Header hanya ditambahkan bila sheet masih kosong.
  if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS)

  sheet.appendRow([
    new Date(),
    data.nama,
    data.email,
    data.alamat,
    data.deskripsi,
    data.keperluan || '-',
  ])
}

/* -------------------------------------------------------------------------- */
/* Notifikasi ke HP (opsional)                                                 */
/* -------------------------------------------------------------------------- */

/** Notifikasi gagal tidak boleh menggagalkan penyimpanan pesan. */
function safeNotify(data) {
  try {
    notifyNewSubmission(data)
  } catch (error) {
    console.error('Gagal mengirim notifikasi: ' + error.message)
  }
}

function notifyNewSubmission(data) {
  const props = PropertiesService.getScriptProperties()
  const token = props.getProperty('TELEGRAM_BOT_TOKEN')
  const chatId = props.getProperty('TELEGRAM_CHAT_ID')
  const notifyEmail = props.getProperty('NOTIFY_EMAIL')

  const message = [
    '📩 Pesan baru dari portofolio',
    '',
    'Nama: ' + data.nama,
    'Email: ' + data.email,
    'Alamat: ' + data.alamat,
    'Keperluan: ' + (data.keperluan || '-'),
    '',
    'Deskripsi:',
    data.deskripsi,
  ].join('\n')

  if (token && chatId) {
    UrlFetchApp.fetch('https://api.telegram.org/bot' + token + '/sendMessage', {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify({ chat_id: chatId, text: message }),
      muteHttpExceptions: true,
    })
  }

  if (notifyEmail) {
    MailApp.sendEmail({
      to: notifyEmail,
      subject: 'Pesan baru dari portofolio: ' + data.nama,
      body: message,
    })
  }
}

function jsonp(e, payload) {
  const requested = e && e.parameter ? String(e.parameter.callback || '') : ''
  const callback = /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(requested) ? requested : 'callback'

  return ContentService
    .createTextOutput(callback + '(' + JSON.stringify(payload) + ');')
    .setMimeType(ContentService.MimeType.JAVASCRIPT)
}

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON)
}

function parseQuery(text) {
  const result = {}
  String(text)
    .split('&')
    .forEach((pair) => {
      if (!pair) return
      const index = pair.indexOf('=')
      const key = decodeURIComponent(index === -1 ? pair : pair.slice(0, index))
      const value = decodeURIComponent(index === -1 ? '' : pair.slice(index + 1))
      result[key] = value
    })
  return result
}
