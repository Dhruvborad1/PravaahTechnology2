import { FOOTER_CONTENT } from './navigation'
import { WHAT_WE_DO_SERVICES } from './services'

export const CONTACT_PAGE_CONTENT = {
  title: 'Contact us',
  email: FOOTER_CONTENT.contact.email,
  phones: FOOTER_CONTENT.contact.phones,
  addressLines: [
    'Amorina Market, near Puna BRTS Junction, Punagam, Varachha,',
    'Surat, Gujarat 395011',
  ],
  form: {
    nameLabel: 'Name',
    phoneLabel: 'Phone',
    serviceLabel: 'Service',
    detailsLabel: 'Project details',
    submitLabel: 'Open email to send',
    defaultService: WHAT_WE_DO_SERVICES[0].title,
    serviceOptions: WHAT_WE_DO_SERVICES.map((service) => service.title),
  },
}

export const CONTACT_MAP_CONTENT = {
  title: 'Find us',
  openLabel: 'Open in Google Maps',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Amorina+Textile+Market+Punagam+Varachha+Surat+Gujarat+395011',
  embedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3535.7446402233763!2d72.87301237503615!3d21.20021768049297!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04fe29d2d8163%3A0x5947955bdb791d63!2sAmorina%20Textile%20Market!5e1!3m2!1sen!2sin!4v1798093956548!5m2!1sen!2sin',
}
