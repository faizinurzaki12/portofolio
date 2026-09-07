/**
 * utils.js — helper bersama: parsing daftar teknologi/tags & kompresi gambar.
 * File tambahan; tidak mengubah store.js atau koneksi Supabase.
 */
(function (global) {
  'use strict';

  // ==========================================================================
  // 1. PARSER DAFTAR TEKNOLOGI / TAGS (ANTI RUSAK / ANTI DOBEL-ENCODE)
  // ==========================================================================
  // Membersihkan satu item dari sisa tanda kutip/backslash/kurung siku yang
  // kadang tertinggal akibat data lama yang tersimpan dalam bentuk JSON
  // string berlapis (mis. dari input sebelumnya yang tidak konsisten).
  function cleanTechItem(item) {
    if (item === null || item === undefined) return '';
    var s = String(item);
    for (var i = 0; i < 4; i++) {
      var before = s;
      s = s.trim();
      s = s.replace(/^\[+/, '').replace(/\]+$/, '');
      s = s.replace(/^"+|"+$/g, '');
      s = s.replace(/^\\+|\\+$/g, '');
      s = s.replace(/^'+|'+$/g, '');
      if (s === before) break;
    }
    return s.trim();
  }

  // Menerima input dalam format APA PUN (array asli, string JSON, string JSON
  // berlapis/dobel-encode, literal array Postgres "{a,b,c}", atau string biasa
  // dipisah koma) dan selalu mengembalikan array string bersih.
  function parseTechList(raw) {
    if (raw === null || raw === undefined || raw === '') return [];

    if (Array.isArray(raw)) {
      return raw.map(cleanTechItem).filter(Boolean);
    }

    var str = String(raw).trim();
    if (!str) return [];

    // Coba JSON.parse berulang kali (menangani string yang ter-JSON-encode
    // lebih dari sekali)
    var attempt = str;
    for (var i = 0; i < 3; i++) {
      try {
        var parsed = JSON.parse(attempt);
        if (Array.isArray(parsed)) {
          return parsed.map(cleanTechItem).filter(Boolean);
        }
        if (typeof parsed === 'string' && parsed !== attempt) {
          attempt = parsed;
          continue;
        }
        break;
      } catch (e) {
        break;
      }
    }

    // Literal array Postgres, mis: {Html,Css,"Boostrap 5"}
    if (/^\{[\s\S]*\}$/.test(str)) {
      str = str.slice(1, -1);
    } else {
      // Buang sisa kurung siku jika ada dari string JSON yang rusak
      str = str.replace(/^\[+|\]+$/g, '');
    }

    return str
      .split(',')
      .map(cleanTechItem)
      .filter(Boolean);
  }

  function escapeHtmlUtil(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // Render langsung ke HTML badge, satu kotak per teknologi.
  function techBadgesHtml(raw, badgeClass) {
    var cls = badgeClass || 'badge bg-secondary me-1 mb-1';
    var list = parseTechList(raw);
    return list
      .map(function (t) {
        return '<span class="' + cls + '">' + escapeHtmlUtil(t) + '</span>';
      })
      .join('');
  }

  // ==========================================================================
  // 2. KOMPRESI GAMBAR (RESIZE VIA CANVAS + RE-ENCODE JPEG, HASIL ~KB)
  // ==========================================================================
  function compressImageFile(file, options) {
    options = options || {};
    var maxWidth = options.maxWidth || 800;
    var maxHeight = options.maxHeight || 800;
    var quality = typeof options.quality === 'number' ? options.quality : 0.75;
    var targetKB = options.targetKB || 300;

    return new Promise(function (resolve, reject) {
      if (!file) {
        reject(new Error('File tidak ditemukan.'));
        return;
      }
      if (!/^image\//.test(file.type)) {
        reject(new Error('File yang dipilih bukan gambar.'));
        return;
      }

      var reader = new FileReader();
      reader.onerror = function () {
        reject(new Error('Gagal membaca file gambar.'));
      };
      reader.onload = function (e) {
        var img = new Image();
        img.onerror = function () {
          reject(new Error('Gagal memuat gambar.'));
        };
        img.onload = function () {
          var w = img.naturalWidth || img.width;
          var h = img.naturalHeight || img.height;

          if (w > maxWidth || h > maxHeight) {
            var ratio = Math.min(maxWidth / w, maxHeight / h);
            w = Math.max(1, Math.round(w * ratio));
            h = Math.max(1, Math.round(h * ratio));
          }

          var canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          var ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);

          function approxKB(dataUrl) {
            return Math.round((dataUrl.length * 0.75) / 1024);
          }

          var q = quality;
          var dataUrl = canvas.toDataURL('image/jpeg', q);
          var attempts = 0;

          // Turunkan kualitas bertahap sampai mendekati ukuran target (KB)
          while (approxKB(dataUrl) > targetKB && q > 0.3 && attempts < 8) {
            q -= 0.08;
            dataUrl = canvas.toDataURL('image/jpeg', q);
            attempts++;
          }

          resolve(dataUrl);
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  global.AppUtils = {
    parseTechList: parseTechList,
    techBadgesHtml: techBadgesHtml,
    escapeHtml: escapeHtmlUtil,
    compressImageFile: compressImageFile
  };
})(typeof window !== 'undefined' ? window : this);
