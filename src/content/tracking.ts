// Google Ads and Google Analytics settings.
//
// Leave a value empty to switch that part off. With no IDs set, no Google script is loaded.
// The tag only loads after a visitor clicks "Accept Cookies" in the cookie banner (UK PECR/GDPR).
//
// Where to find the values in Google Ads:
//   Goals > Conversions > Summary > New conversion action > Website > "Add a conversion action manually".
//   Create one action per entry in `conversions` (category "Contact" for calls and WhatsApp,
//   "Submit lead form" for the quote form). Open each action > "Use Google tag" and copy the
//   "send_to" value, which looks like 'AW-123456789/AbCdEfGhIjKlMnOp'.
export const tracking = {
  /** Google Ads account tag, e.g. 'AW-123456789'. */
  // Google Ads account 560-637-0191 (signed in as the personal Google account, UK time, GBP).
  googleAdsId: 'AW-18604395936',
  /** Optional Google Analytics 4 measurement ID, e.g. 'G-ABC123XYZ'. */
  ga4Id: '',
  /** Google Ads conversion `send_to` values, e.g. 'AW-123456789/AbCdEfGhIjKlMnOp'. */
  conversions: {
    /** A tap or click on any phone number link. Conversion action "Ask Appliance - Phone click". */
    phoneClick: 'AW-18604395936/0qc7CIjatcIdEKCboqdF',
    /** A click on any WhatsApp link. Conversion action "Ask Appliance - WhatsApp click". */
    whatsappClick: 'AW-18604395936/A7dBCIvatcIdEKCboqdF',
    /** A submitted "Book a Repair" form, which opens a prepared WhatsApp message. Conversion action "Ask Appliance - Quote form". */
    quoteSubmit: 'AW-18604395936/rbmuCI7atcIdEKCboqdF'
  }
} as const;

export type ConversionName = keyof typeof tracking.conversions;

// A new key on purpose: the old banner's "Accept Essential" choice was stored under
// 'ask_appliance_cookies_choice' and must not be read as consent to advertising cookies.
export const cookieChoiceKey = 'ask_appliance_cookie_consent';
