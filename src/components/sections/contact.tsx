"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { toast } from "@/hooks/use-toast"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, Phone, MapPin } from "lucide-react"

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
})

export function ContactSection() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", message: "" },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values)
    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. We'll get back to you shortly.",
    })
    form.reset()
  }

  return (
    <section id="contact" className="min-h-screen py-20 px-4 md:px-8 flex items-center justify-center">
      <div className="container mx-auto">
        <div className="text-center mb-12">
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">
                Get In Touch
            </h2>
            <p className="max-w-2xl mx-auto text-lg text-foreground/80">
                Have a project in mind or just want to say hello? We'd love to hear from you.
            </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-8">
                <InfoItem icon={Mail} title="Email Us" text="navaanithaminteriors@gmail.com" />
                <InfoItem icon={Phone} title="Call Us" text="+91 987 654 3210" />
                <InfoItem icon={MapPin} title="Visit Us" text="123 Design Lane, Creative City" />
            </div>

            <Card className="bg-background/30 backdrop-blur-lg border border-primary/20 shadow-2xl rounded-2xl p-8">
                <CardContent className="p-0">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-primary font-semibold">Name</FormLabel>
                            <FormControl>
                            <Input placeholder="Your Name" {...field} className="bg-background/80" />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-primary font-semibold">Email</FormLabel>
                            <FormControl>
                            <Input placeholder="your.email@example.com" {...field} className="bg-background/80"/>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-primary font-semibold">Message</FormLabel>
                            <FormControl>
                            <Textarea placeholder="Tell us about your project..." {...field} className="bg-background/80" />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">Send Message</Button>
                    </form>
                </Form>
                </CardContent>
            </Card>
        </div>
      </div>
    </section>
  )
}


const InfoItem = ({ icon: Icon, title, text }: { icon: React.ElementType, title: string, text: string }) => (
    <div className="flex items-start gap-4">
        <div className="p-3 bg-accent/20 rounded-full text-accent">
            <Icon className="w-6 h-6" />
        </div>
        <div>
            <h3 className="font-headline text-xl text-primary">{title}</h3>
            <p className="text-lg text-foreground/80">{text}</p>
        </div>
    </div>
)
