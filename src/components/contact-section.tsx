"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { socialLinks } from "@/lib/data";
import { submitContactForm } from "@/lib/actions";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  subject: z.string().min(5, { message: "Subject must be at least 5 characters." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

type FormData = z.infer<typeof formSchema>;

const iconMap: { [key: string]: React.ElementType } = {
    instagram: Instagram,
    facebook: Facebook,
    youtube: Youtube,
};

export function ContactSection() {
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  async function onSubmit(data: FormData) {
    const result = await submitContactForm(data);
    if (result.success) {
        toast({
            title: "Message Sent!",
            description: result.message,
        });
        form.reset();
    } else {
        toast({
            title: "Error",
            description: result.message,
            variant: "destructive",
        });
    }
  }

  return (
    <section id="contact" className="py-20 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Get In Touch</h2>
            <p className="mt-2 text-lg text-muted-foreground">For bookings, interviews, or collaborations.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <motion.div 
                className="space-y-8"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
            >
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <FormField control={form.control} name="name" render={({ field }) => (
                            <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input placeholder="Your Name" {...field} /></FormControl><FormMessage /></FormItem>
                        )}/>
                        <FormField control={form.control} name="email" render={({ field }) => (
                            <FormItem><FormLabel>Email Address</FormLabel><FormControl><Input placeholder="your.email@example.com" {...field} /></FormControl><FormMessage /></FormItem>
                        )}/>
                        <FormField control={form.control} name="subject" render={({ field }) => (
                            <FormItem><FormLabel>Subject</FormLabel><FormControl><Input placeholder="Booking Inquiry" {...field} /></FormControl><FormMessage /></FormItem>
                        )}/>
                        <FormField control={form.control} name="message" render={({ field }) => (
                            <FormItem><FormLabel>Message</FormLabel><FormControl><Textarea placeholder="Tell us more about your event..." className="min-h-[120px]" {...field} /></FormControl><FormMessage /></FormMessage>
                        )}/>
                        <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90" disabled={form.formState.isSubmitting}>
                            {form.formState.isSubmitting ? "Sending..." : "Send Message"}
                        </Button>
                    </form>
                </Form>
            </motion.div>
            <motion.div
                className="space-y-8"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
            >
                <div>
                    <h3 className="text-xl font-bold font-headline mb-4">Contact Information</h3>
                    <div className="space-y-4 text-foreground/80">
                        <div className="flex items-start gap-4">
                            <Mail className="h-5 w-5 text-accent mt-1 shrink-0" />
                            <a href="mailto:booking@evanyangasi.com" className="hover:text-accent transition-colors">booking@evanyangasi.com</a>
                        </div>
                        <div className="flex items-start gap-4">
                            <Phone className="h-5 w-5 text-accent mt-1 shrink-0" />
                            <span>+1 (234) 567-890</span>
                        </div>
                        <div className="flex items-start gap-4">
                            <MapPin className="h-5 w-5 text-accent mt-1 shrink-0" />
                            <span>Nairobi, Kenya</span>
                        </div>
                    </div>
                </div>
                 <div>
                    <h3 className="text-xl font-bold font-headline pt-6 mb-4">Follow Me</h3>
                    <div className="flex gap-4">
                        {socialLinks.map(link => {
                            const Icon = iconMap[link.icon];
                            return (
                                <Link href={link.url} key={link.name} target="_blank" rel="noopener noreferrer" aria-label={link.name}>
                                    <Button variant="outline" size="icon" className="h-12 w-12 hover:bg-accent hover:text-accent-foreground transition-colors">
                                        <Icon className="h-6 w-6" />
                                    </Button>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </motion.div>
        </div>
      </div>
    </section>
  );
}
