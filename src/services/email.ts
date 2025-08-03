import emailjs from "@emailjs/browser";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
  console.error("Credenciais do EmailJS:", {
    SERVICE_ID,
    TEMPLATE_ID,
    PUBLIC_KEY,
  });
  throw new Error("Credenciais do EmailJS não configuradas corretamente");
}

interface EmailParams {
  to_name: string;
  to_email: string;
  assigned_name: string;
  assigned_gift: string;
}

export const sendGiftEmail = async ({
  to_name,
  to_email,
  assigned_name,
  assigned_gift,
}: EmailParams): Promise<void> => {
  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    throw new Error("Credenciais do EmailJS não configuradas corretamente");
  }

  try {
    console.log(
      `Enviando email para ${to_name} sobre seu amigo secreto ${assigned_name}`
    );
    const result = await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      {
        to_name,
        to_email,
        assigned_name,
        assigned_gift,
      },
      PUBLIC_KEY
    );

    console.log(`Email enviado com sucesso para ${to_name}`);
  } catch (error) {
    console.error(`Erro ao enviar e-mail para ${to_name}:`, error);
    throw error;
  }
};
