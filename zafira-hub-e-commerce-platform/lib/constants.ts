/**
 * Zee Emporium Constants
 * Update these values with your actual business information
 */

// WhatsApp Business Number (format: country code + number without + or spaces)
// Example: "2348012345678" for Nigeria, "971501234567" for UAE
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "97450446087"

// WhatsApp Message Templates
export const WHATSAPP_MESSAGES = {
  general: "Hello Zee Emporium Admin, I need assistance",
  order: (orderDetails: string) => `Hello Admin, I want to place an order:\n\n${orderDetails}`,
}

// Build WhatsApp URL
export const getWhatsAppUrl = (message?: string) => {
  const text = message ? encodeURIComponent(message) : encodeURIComponent(WHATSAPP_MESSAGES.general)
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`
}

