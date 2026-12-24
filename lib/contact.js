export const EMAIL = "contact@djdiptayan.in";
// Digits with country code, e.g. "919999999999". The WhatsApp buttons stay hidden while empty.
export const WHATSAPP = "919474182596";
export const whatsappUrl = WHATSAPP
    ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hi Diptayan, I have a project in mind.")}`
    : "";
