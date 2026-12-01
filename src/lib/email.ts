import emailjs from "@emailjs/browser";

type NotificationEmail = {
  customerEmail: string;
  customerName: string;
  subject: string;
  message: string;
  template: "order" | "contact";
};

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const orderTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const contactTemplateId = import.meta.env.VITE_EMAILJS_CONTACT_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const restaurantEmail = import.meta.env.VITE_RESTAURANT_EMAIL || import.meta.env.VITE_CONTACT_EMAIL;

export async function sendNotificationEmails({
  customerEmail,
  customerName,
  subject,
  message,
  template,
}: NotificationEmail) {
  const templateId = template === "order" ? orderTemplateId : contactTemplateId;

  if (!serviceId || !templateId || !publicKey || !restaurantEmail) {
    throw new Error("El servicio de correo todavía no está configurado.");
  }

  const recipients = [
    {
      email: restaurantEmail,
      name: "equipo de La Buena Mesa",
      replyTo: customerEmail,
    },
    {
      email: customerEmail,
      name: customerName,
      replyTo: restaurantEmail,
    },
  ];
  const results: boolean[] = [];

  for (const [index, recipient] of recipients.entries()) {
    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          to_email: recipient.email,
          to_name: recipient.name,
          customer_name: customerName,
          customer_email: customerEmail,
          reply_to: recipient.replyTo,
          subject,
          message,
        },
        { publicKey },
      );
      results.push(true);
    } catch {
      results.push(false);
    }

    // EmailJS documents a limit of one send request per second.
    if (index < recipients.length - 1) {
      await new Promise<void>((resolve) => window.setTimeout(resolve, 1100));
    }
  }

  if (results.every(Boolean)) return;

  throw new Error(
    "No se pudieron enviar todos los correos. Revisá la configuración e intentá nuevamente.",
  );
}
