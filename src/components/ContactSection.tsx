import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, MapPin, Phone, Linkedin, Github, Send, Download } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    description: "farhan.rafi@example.com",
    href: "mailto:farhan.rafi@example.com"
  },
  {
    icon: Phone,
    title: "Phone",
    description: "+1 (555) 123-4567",
    href: "tel:+15551234567"
  },
  {
    icon: MapPin,
    title: "Location",
    description: "Available Worldwide",
    href: "#"
  },
  {
    icon: Linkedin,
    title: "LinkedIn",
    description: "linkedin.com/in/farhanrafi",
    href: "https://linkedin.com/in/farhanrafi"
  }
];

export function ContactSection() {
  return (
    <section className="py-20 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold font-montserrat text-white mb-6">
            Contact & Social Links
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-sky-500 to-teal-500 mx-auto rounded-full"></div>
          <p className="text-lg text-slate-300 mt-6 max-w-2xl mx-auto">
            Let's discuss aerospace engineering opportunities and innovative projects
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-white mb-8">Get In Touch</h3>
              <div className="grid gap-6">
                {contactInfo.map((info, index) => (
                  <Card key={info.title} className="group bg-slate-800/50 border-slate-700 hover:border-sky-400/50 transition-all duration-300 hover:transform hover:scale-105">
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
                ))}
              </div>
            </div>

            {/* Social Links & Resume */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-white">Connect & Download</h3>
              <div className="flex flex-wrap gap-4">
                <Button 
                  className="bg-blue-600 hover:bg-blue-700 text-white transition-all duration-300 hover:scale-110"
                >
                  <Linkedin className="h-5 w-5 mr-2" />
                  LinkedIn
                </Button>
                <Button 
                  className="bg-gray-800 hover:bg-gray-700 text-white transition-all duration-300 hover:scale-110"
                >
                  <Github className="h-5 w-5 mr-2" />
                  GitHub
                </Button>
                <Button 
                  className="bg-gradient-to-r from-sky-500 to-teal-500 hover:from-sky-600 hover:to-teal-600 text-white transition-all duration-300 hover:scale-110"
                >
                  <Mail className="h-5 w-5 mr-2" />
                  Email
                </Button>
                <Button 
                  variant="outline"
                  className="border-sky-400 text-sky-400 hover:bg-sky-400/10 transition-all duration-300 hover:scale-110"
                >
                  <Download className="h-5 w-5 mr-2" />
                  Resume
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
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-slate-300">Name</Label>
                  <Input 
                    id="name" 
                    placeholder="Your name" 
                    className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-sky-400"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-slate-300">Email</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="your.email@example.com" 
                    className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-sky-400"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject" className="text-slate-300">Subject</Label>
                <Input 
                  id="subject" 
                  placeholder="What's this about?" 
                  className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-sky-400"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message" className="text-slate-300">Message</Label>
                <Textarea 
                  id="message" 
                  placeholder="Tell me about your project or inquiry..." 
                  rows={5}
                  className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-sky-400"
                />
              </div>
              <Button className="w-full group bg-gradient-to-r from-sky-500 to-teal-500 hover:from-sky-600 hover:to-teal-600 text-white">
                <Send className="mr-2 group-hover:translate-x-1 transition-transform" />
                Send Message
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}