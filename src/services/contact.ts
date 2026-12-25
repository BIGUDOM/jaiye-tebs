   // src/services/contact.ts
   export interface ContactFormData {
     name: string;
     email: string;
     projectType: string;
     message: string;
   }

   export const submitContactForm = async (data: ContactFormData): Promise<{ success: boolean; message: string }> => {
     // SIMULATION: Replace this setTimeout with actual fetch/axios call to Formspree, EmailJS, or custom backend
     return new Promise((resolve) => {
       setTimeout(() => {
         console.log("Form submitted:", data);
         resolve({ success: true, message: "Thank you. Your enquiry has been sent successfully." });
       }, 1500);
     });
   };