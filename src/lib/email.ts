import emailjs from "@emailjs/browser";

type NotificationEmail = {
  customerEmail: string;
  customerName: string;
  subject: string;
  message: string;
};

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const restaurantEmail = import.meta.env.VITE_RESTAURANT_EMAIL || import.meta.env.VITE_CONTACT_EMAIL;

export async function sendNotificationEmails({
  customerEmail,
  customerName,
  subject,
  message,
}: NotificationEmail) {
  if (!serviceId || !templateId || !publicKey || !restaurantEmail) {
    throw new Error("El servicio de correo todavía no está configurado.");
  }

  const sendTo = (toEmail: string, toName: string) =>
    emailjs.send(
      serviceId,
      templateId,
      {
        to_email: toEmail,
        to_name: toName,
        customer_name: customerName,
        customer_email: customerEmail,
        reply_to: customerEmail,
        subject,
        message,
      },
      { publicKey },
    );

  const results = await Promise.allSettled([
    sendTo(restaurantEmail, "La Buena Mesa"),
    sendTo(customerEmail, customerName),
  ]);

  if (results.every((result) => result.status === "fulfilled")) return;

  throw new Error(
    results.some((result) => result.status === "rejected")
      ? "No se pudieron enviar todos los correos. Revisá la configuración e intentá nuevamente."
      : "No se pudieron enviar los correos.",
  );
}
