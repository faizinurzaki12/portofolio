<script setup>
import ContactForm from '@/components/ContactForm.vue'
import ContactLinks from '@/components/ContactLinks.vue'
import SectionHeading from '@/components/SectionHeading.vue'
</script>

<template>
  <section class="section">
    <div class="container-narrow">
      <SectionHeading
        eyebrow="Kontak"
        title="Mari terhubung"
        subtitle="Punya pertanyaan atau ingin bekerja sama? Pilih kanal yang paling nyaman untuk Anda."
      />

      <ContactLinks />
      <ContactForm />
    </div>
  </section>
</template>
