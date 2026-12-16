import { useRef, useState } from "react";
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
  const [isGlitching, setIsGlitching] = useState(false);
  const glitchTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const contactCardRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const { toast } = useToast();

  const handleCardPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !contactCardRef.current) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    contactCardRef.current.style.setProperty("--card-tilt-x", `${x * 8}deg`);
    contactCardRef.current.style.setProperty("--card-tilt-y", `${y * -8}deg`);
  };

  const resetCardTilt = () => {
    contactCardRef.current?.style.setProperty("--card-tilt-x", "0deg");
    contactCardRef.current?.style.setProperty("--card-tilt-y", "0deg");
  };

  const handleCardClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("a,button,input,textarea,label")) return;
    setIsGlitching(true);
    if (glitchTimeout.current) clearTimeout(glitchTimeout.current);
    glitchTimeout.current = setTimeout(() => setIsGlitching(false), 360);
  };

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
            className="text-4xl lg:text-5xl font-bold font-montserrat text-foreground mb-6"
          >
            Contact & Social Links
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
          <p 
            className="text-lg text-muted-foreground mt-6 max-w-2xl mx-auto"
          >
            Let's discuss aerospace engineering opportunities and innovative projects
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-8">Get In Touch</h3>
              <div className="grid gap-6">
                {contactInfo.map((info) => {
                  const isExternal = info.href.startsWith("http");
                  const isClickable = info.href !== "#";
                  
                  const cardContent = (
                    <Card className="group bg-secondary/50 border-border hover:border-primary/50 transition-all duration-300 hover:transform hover:scale-105 cursor-pointer">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                          <div className="p-3 rounded-xl bg-gradient-to-r from-primary/20 to-accent/20 group-hover:from-primary/30 group-hover:to-accent/30 transition-all duration-300">
                            <info.icon className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground">{info.title}</h4>
                            <p className="text-muted-foreground">{info.description}</p>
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
              <h3 className="text-xl font-semibold text-foreground">Connect & Download</h3>
              <div className="flex flex-wrap gap-4">
                <Button 
                  asChild
                  className="bg-primary hover:bg-primary text-foreground transition-all duration-300 hover:scale-110"
                >
                  <a href="https://www.linkedin.com/in/farhan-rafi-a0a0b8261" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="h-5 w-5 mr-2" />
                    LinkedIn
                  </a>
                </Button>
                <Button 
                  asChild
                  className="bg-accent hover:bg-accent text-foreground transition-all duration-300 hover:scale-110"
                >
                  <a href="https://wa.me/8801612684172" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-5 w-5 mr-2" />
                    WhatsApp
                  </a>
                </Button>
                <Button 
                  asChild
                  className="bg-gradient-to-r from-primary to-accent hover:from-primary hover:to-accent text-foreground transition-all duration-300 hover:scale-110"
                >
                  <a href="mailto:farhan.rafi.sp@gmail.com">
                    <Mail className="h-5 w-5 mr-2" />
                    Email
                  </a>
                </Button>
                <Button 
                  asChild
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary/10 transition-all duration-300 hover:scale-110"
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
          <Card
            ref={contactCardRef}
            className={`contact-tilt-card bg-secondary/50 border-border${isGlitching ? " contact-card-glitch" : ""}`}
            onPointerMove={handleCardPointerMove}
            onPointerLeave={resetCardTilt}
            onClick={handleCardClick}
          >
            <CardHeader>
              <CardTitle className="text-foreground text-2xl">Send a Message</CardTitle>
              <CardDescription className="text-muted-foreground">
                I'll get back to you as soon as possible
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-muted-foreground">Name</Label>
                    <Input 
                      id="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your name" 
                      className="bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground focus:border-primary"
                      disabled={isLoading}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-muted-foreground">Email</Label>
                    <Input 
                      id="email" 
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="your.email@example.com" 
                      className="bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground focus:border-primary"
                      disabled={isLoading}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject" className="text-muted-foreground">Subject</Label>
                  <Input 
                    id="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="What's this about?" 
                    className="bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground focus:border-primary"
                    disabled={isLoading}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-muted-foreground">Message</Label>
                  <Textarea 
                    id="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell me about your project or inquiry..." 
                    rows={5}
                    className="bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground focus:border-primary"
                    disabled={isLoading}
                  />
                </div>
                <Button 
                  type="submit"
                  disabled={isLoading}
                  className="w-full group bg-gradient-to-r from-primary to-accent hover:from-primary hover:to-accent text-foreground"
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