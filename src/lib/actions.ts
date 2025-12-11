"use server";

import { z } from "zod";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  subject: z.string().min(5, "Subject must be at least 5 characters."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

type FormData = z.infer<typeof formSchema>;

export async function submitContactForm(data: FormData) {
  const parsedData = formSchema.safeParse(data);
  if (!parsedData.success) {
    // Construct a more detailed error message if needed
    const firstError = parsedData.error.errors[0].message;
    return { success: false, message: firstError || "Invalid form data." };
  }
  
  console.log("Form submitted:", parsedData.data);
  // In a real application, you would integrate an email service here.
  // e.g., await sendEmail(parsedData.data);
  
  return { success: true, message: "Thank you for your message! We'll be in touch soon." };
}
