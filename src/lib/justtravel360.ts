export const contactNumberDisplay = "+91 70396 73096";
export const contactNumberHref = "tel:+917039673096";

const whatsappNumber = "917039673096";

export function whatsappHref(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const bookingPrice = 4999;
export const bookingPriceDisplay = `₹${new Intl.NumberFormat("en-IN").format(bookingPrice)}`;
export const bookingLabel = `Book for ${bookingPriceDisplay}`;

export const bookingMessage =
  `Hi JUSTTRAVEL360, I'm interested in the booking option shown for ${bookingPriceDisplay}. Please share the details.`;
