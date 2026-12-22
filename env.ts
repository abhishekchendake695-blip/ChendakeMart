const env = import.meta.env;

export const config = {
  whatsapp: String(env.VITE_WHATSAPP_NUMBER || '919623616575').replace(/\D/g, ''),
  siteUrl: String(env.VITE_SITE_URL ?? '').replace(/\/$/, ''),
};
