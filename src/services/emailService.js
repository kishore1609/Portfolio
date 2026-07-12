import emailjs from "@emailjs/browser";

export const sendEmail = async (form) => {
  try {
    await emailjs.sendForm(
      "service_81bqr6o",
      "template_b9kq4pp",
      form,
      "gioY96Mm4xnNaFOhT"
    );

    return true;
  } catch (error) {
    console.error("EmailJS Error:", error);
    return false;
  }
};