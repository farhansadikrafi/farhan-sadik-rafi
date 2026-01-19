import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, MapPin, Phone, Linkedin, MessageCircle, Send, Download, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Contact3DBackground } from "./Contact3DBackground";

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    description: "01612684172",
    href: "tel:+8801612684172"
  },
  {
    icon: Mail,
    title: "Email",
    description: "farhan.rafi.sp@gmail.com",
    href: "mailto:farhan.rafi.sp@gmail.com"
  },
  {
    icon: MapPin,
    title: "Location",
    description: "Dhaka, Bangladesh",
    href: "https://www.google.com/maps/search/?api=1&query=Dhaka"
  },
  {
    icon: Linkedin,
    title: "LinkedIn",
    description: "linkedin.com/in/farhan-rafi-a0a0b8261",
    href: "https://www.linkedin.com/in/farhan-rafi-a0a0b8261"
  }
];

export function ContactSection() {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      toast({
        title: "Missing fields",
        description: "Please fill in all fields before sending.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke("send-contact-email", {
        body: formData,
      });

      if (error) throw error;

      toast({
        title: "Message sent!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });

      // Reset form
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error: any) {
      console.error("Error sending message:", error);
      toast({
        title: "Failed to send message",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="relative py-20 overflow-hidden">
      {/* 3D Background */}
      <Contact3DBackground />
      
      {/* Content Overlay */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 
            className="text-4xl lg:text-5xl font-bold font-montserrat text-white mb-6"
            style={{ textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}
          >
            Contact & Social Links
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-sky-500 to-teal-500 mx-auto rounded-full"></div>
          <p 
            className="text-lg text-slate-300 mt-6 max-w-2xl mx-auto"
            style={{ textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}
          >
            Let's discuss aerospace engineering opportunities and innovative projects
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-white mb-8">Get In Touch</h3>
              <div className="grid gap-6">
                {contactInfo.map((info) => {
                  const isExternal = info.href.startsWith("http");
                  const isClickable = info.href !== "#";
                  
                  const cardContent = (
                    <Card className="group bg-slate-800/50 border-slate-700 hover:border-sky-400/50 transition-all duration-300 hover:transform hover:scale-105 cursor-pointer">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                          <div className="p-3 rounded-xl bg-gradient-to-r from-sky-500/20 to-teal-500/20 group-hover:from-sky-500/30 group-hover:to-teal-500/30 transition-all duration-300">
                            <info.icon className="h-6 w-6 text-sky-400" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-white">{info.title}</h4>
                            <p className="text-slate-400">{info.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );

                  return isClickable ? (
                    <a
                      key={info.title}
                      href={info.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                    >
                      {cardContent}
                    </a>
                  ) : (
                    <div key={info.title}>{cardContent}</div>
                  );
                })}
              </div>
            </div>

            {/* Social Links & Resume */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-white">Connect & Download</h3>
              <div className="flex flex-wrap gap-4">
                <Button 
                  asChild
                  className="bg-blue-600 hover:bg-blue-700 text-white transition-all duration-300 hover:scale-110"
                >
                  <a href="https://www.linkedin.com/in/farhan-rafi-a0a0b8261" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="h-5 w-5 mr-2" />
                    LinkedIn
                  </a>
                </Button>
                <Button 
                  asChild
                  className="bg-green-600 hover:bg-green-700 text-white transition-all duration-300 hover:scale-110"
                >
                  <a href="https://wa.me/8801612684172" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-5 w-5 mr-2" />
                    WhatsApp
                  </a>
                </Button>
                <Button 
                  asChild
                  className="bg-gradient-to-r from-sky-500 to-teal-500 hover:from-sky-600 hover:to-teal-600 text-white transition-all duration-300 hover:scale-110"
                >
                  <a href="mailto:farhan.rafi.sp@gmail.com">
                    <Mail className="h-5 w-5 mr-2" />
                    Email
                  </a>
                </Button>
                <Button 
                  asChild
                  variant="outline"
                  className="border-sky-400 text-sky-400 hover:bg-sky-400/10 transition-all duration-300 hover:scale-110"
                >
                  <a href="/Farhan_Sadik_Rafi_Resume.pdf" target="_blank" rel="noopener noreferrer">
                    <Download className="h-5 w-5 mr-2" />
                    Resume
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white text-2xl">Send a Message</CardTitle>
              <CardDescription className="text-slate-400">
                I'll get back to you as soon as possible
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-slate-300">Name</Label>
                    <Input 
                      id="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your name" 
                      className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-sky-400"
                      disabled={isLoading}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-slate-300">Email</Label>
                    <Input 
                      id="email" 
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="your.email@example.com" 
                      className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-sky-400"
                      disabled={isLoading}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject" className="text-slate-300">Subject</Label>
                  <Input 
                    id="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="What's this about?" 
                    className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-sky-400"
                    disabled={isLoading}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-slate-300">Message</Label>
                  <Textarea 
                    id="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell me about your project or inquiry..." 
                    rows={5}
                    className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-sky-400"
                    disabled={isLoading}
                  />
                </div>
                <Button 
                  type="submit"
                  disabled={isLoading}
                  className="w-full group bg-gradient-to-r from-sky-500 to-teal-500 hover:from-sky-600 hover:to-teal-600 text-white"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 group-hover:translate-x-1 transition-transform" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}