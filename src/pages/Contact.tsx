import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PublicHeader } from '@/components/PublicHeader';
import { PublicFooter } from '@/components/PublicFooter';
import { useToast } from '@/hooks/use-toast';
import { BreadcrumbNav } from '@/components/ui/breadcrumb-nav';
import { useSEO } from '@/hooks/useSEO';
import { generateContactPageSchema, useBreadcrumbSchema } from '@/utils/seoHelpers';
import { useWebCategories } from '@/hooks/useWebCategories';
import { useCompanyConfig } from '@/hooks/useCompanyConfig';
import emailjs from 'emailjs-com';
import { Mail, MessageCircle, MapPin, Phone, Globe, Clock } from 'lucide-react';

export default function Contact() {
  const { categories } = useWebCategories();
  const companyConfig = useCompanyConfig();

  useSEO(
    {
      title: 'Contact Us',
      description: `Get in touch with ${companyConfig.name}. ${companyConfig.address ? `Located at ${companyConfig.address}` : ''}${companyConfig.phone ? `. Call ${companyConfig.phone}` : ''}${companyConfig.email ? ` or email ${companyConfig.email}` : ''} for inquiries and support.`,
      keywords: 'contact, support, customer service, healthcare inquiries, hospital equipment support',
      url: '/contact',
      type: 'website',
    },
    generateContactPageSchema(companyConfig)
  );

  useBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Contact Us', url: '/contact' }
  ], companyConfig);

  // Initialize EmailJS
  emailjs.init('dK906nDGwBHoPvOsr');

  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [contactMethod, setContactMethod] = useState<'email' | 'whatsapp'>('email');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    if (contactMethod === 'email') {
      handleEmailSubmit();
    } else {
      handleWhatsAppSubmit();
    }
  };

  const handleEmailSubmit = async () => {
    try {
      const templateParams = {
        to_email: companyConfig.email || '',
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone,
        company: formData.company,
        subject: formData.subject,
        message: formData.message,
      };

      await emailjs.send('service_v8xry1b', 'template_ulgafes', templateParams);

      toast({
        title: "Success!",
        description: "Your inquiry has been sent via email. We'll get back to you shortly.",
      });

      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send email. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppSubmit = () => {
    try {
      const message = `*Inquiry from ${companyConfig.name} Contact Form*
━━━━━━━━━━━━━━━━━━━━━━

*From:*
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
${formData.company ? `Company: ${formData.company}` : ''}

*Subject:*
${formData.subject}

*Message:*
${formData.message}

━━━━━━━━━━━━━━━━━━━━━━`;

      const whatsappPhone = companyConfig.phone?.replace(/\D/g, '').slice(-12);
      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappPhone}&text=${encodedMessage}`;

      window.open(whatsappUrl, '_blank');

      toast({
        title: "Success!",
        description: "Opening WhatsApp. Please review and send your message.",
      });

      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to open WhatsApp. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const addressLine = [companyConfig.city, companyConfig.state, companyConfig.postal_code, companyConfig.country].filter(Boolean).join(', ');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-primary/30 selection:text-primary">
      <PublicHeader currentPage="contact" />

      <BreadcrumbNav items={[{ label: 'Contact Us', href: '/contact' }]} />

      <section className="relative overflow-hidden py-8 sm:py-10">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent -z-10" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-2">
            Contact{' '}
            <span className="bg-gradient-to-r from-primary via-indigo-600 to-pink-500 bg-clip-text text-transparent">
              Us
            </span>
          </h1>
          <p className="text-base sm:text-lg text-gray-600">
            Get in touch with our team for inquiries and support
          </p>
        </div>
      </section>

      <section className="pb-8 sm:pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3 bg-white rounded-3xl border border-gray-200 shadow-sm p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-5">Send us a message</h2>

              <fieldset className="mb-6">
                <legend className="sr-only">Choose contact method</legend>
                <div className="inline-flex w-full p-1 rounded-2xl bg-gray-100" role="group">
                  <button
                    type="button"
                    onClick={() => setContactMethod('email')}
                    aria-pressed={contactMethod === 'email'}
                    aria-label="Send message via email"
                    className={`flex-1 py-2.5 px-3 rounded-xl font-semibold text-sm sm:text-base flex items-center justify-center gap-2 transition-all duration-300 min-h-[44px] ${
                      contactMethod === 'email'
                        ? 'bg-white text-primary shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Mail size={18} />
                    <span>Email</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setContactMethod('whatsapp')}
                    aria-pressed={contactMethod === 'whatsapp'}
                    aria-label="Send message via WhatsApp"
                    className={`flex-1 py-2.5 px-3 rounded-xl font-semibold text-sm sm:text-base flex items-center justify-center gap-2 transition-all duration-300 min-h-[44px] ${
                      contactMethod === 'whatsapp'
                        ? 'bg-white text-green-700 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <MessageCircle size={18} />
                    <span>WhatsApp</span>
                  </button>
                </div>
              </fieldset>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <Label htmlFor="name" className="text-gray-700 mb-2 block text-sm">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="min-h-[44px] text-base rounded-xl border-gray-200 focus:border-primary"
                      placeholder="Your full name"
                      autoComplete="name"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-gray-700 mb-2 block text-sm">Email Address *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="min-h-[44px] text-base rounded-xl border-gray-200 focus:border-primary"
                      placeholder="your.email@example.com"
                      autoComplete="email"
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone" className="text-gray-700 mb-2 block text-sm">Phone Number</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      className="min-h-[44px] text-base rounded-xl border-gray-200 focus:border-primary"
                      placeholder="+254 XXX XXX XXX"
                      autoComplete="tel"
                    />
                  </div>

                  <div>
                    <Label htmlFor="company" className="text-gray-700 mb-2 block text-sm">Company/Institution</Label>
                    <Input
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="min-h-[44px] text-base rounded-xl border-gray-200 focus:border-primary"
                      placeholder="Your organization name"
                      autoComplete="organization"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="subject" className="text-gray-700 mb-2 block text-sm">Subject *</Label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="min-h-[44px] text-base rounded-xl border-gray-200 focus:border-primary"
                    placeholder="What is this about?"
                  />
                </div>

                <div>
                  <Label htmlFor="message" className="text-gray-700 mb-2 block text-sm">Message *</Label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-base min-h-[120px]"
                    placeholder="Please provide details about your inquiry..."
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full text-white font-semibold flex items-center justify-center gap-2 min-h-[48px] text-base rounded-xl shadow-sm transition-all duration-300 ${
                    contactMethod === 'email'
                      ? 'bg-primary hover:bg-primary/90 hover:shadow-[0_0_20px_hsl(var(--primary)/0.35)]'
                      : 'bg-green-600 hover:bg-green-700 hover:shadow-[0_0_20px_rgba(22,163,74,0.35)]'
                  }`}
                  size="lg"
                >
                  {contactMethod === 'email' ? (
                    <>
                      <Mail size={20} />
                      {isSubmitting ? 'Sending via Email...' : 'Send via Email'}
                    </>
                  ) : (
                    <>
                      <MessageCircle size={20} />
                      {isSubmitting ? 'Opening WhatsApp...' : 'Send via WhatsApp'}
                    </>
                  )}
                </Button>
              </form>
            </div>

            <div className="lg:col-span-2 space-y-4">
              <div className="rounded-3xl bg-gradient-to-br from-primary to-indigo-600 text-white p-6 sm:p-7 shadow-lg">
                <h2 className="text-xl font-bold mb-4">{companyConfig.name}</h2>
                <ul className="space-y-4 text-sm">
                  {(companyConfig.address || addressLine) && (
                    <li className="flex gap-3">
                      <MapPin size={18} className="flex-shrink-0 mt-0.5 text-white/80" />
                      <span className="text-white/90">
                        {companyConfig.address && <span className="block">{companyConfig.address}</span>}
                        {addressLine && <span className="block">{addressLine}</span>}
                      </span>
                    </li>
                  )}
                  {companyConfig.phone && (
                    <li className="flex gap-3">
                      <Phone size={18} className="flex-shrink-0 mt-0.5 text-white/80" />
                      <a href={`tel:${companyConfig.phone}`} className="text-white hover:underline">{companyConfig.phone}</a>
                    </li>
                  )}
                  {companyConfig.email && (
                    <li className="flex gap-3">
                      <Mail size={18} className="flex-shrink-0 mt-0.5 text-white/80" />
                      <a href={`mailto:${companyConfig.email}`} className="text-white hover:underline break-all">{companyConfig.email}</a>
                    </li>
                  )}
                  {companyConfig.website && (
                    <li className="flex gap-3">
                      <Globe size={18} className="flex-shrink-0 mt-0.5 text-white/80" />
                      <a
                        href={companyConfig.website.startsWith('http') ? companyConfig.website : `https://${companyConfig.website}`}
                        className="text-white hover:underline break-all"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {companyConfig.website}
                      </a>
                    </li>
                  )}
                </ul>
              </div>

              <div className="rounded-3xl bg-white border border-gray-200 shadow-sm p-6 sm:p-7">
                <div className="flex items-center gap-2 mb-3">
                  <Clock size={18} className="text-primary" />
                  <h3 className="font-bold text-gray-900">Business Hours</h3>
                </div>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex justify-between"><span>Monday - Friday</span><span className="font-medium text-gray-900">8:00 AM - 5:00 PM</span></li>
                  <li className="flex justify-between"><span>Saturday</span><span className="font-medium text-gray-900">Closed</span></li>
                  <li className="flex justify-between"><span>Sunday & Public Holidays</span><span className="font-medium text-gray-900">Closed</span></li>
                </ul>
                <p className="mt-4 pt-4 border-t border-gray-100 text-sm text-gray-600">
                  We typically respond within 24 business hours. For urgent matters, please call us directly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-12 sm:pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-gray-200 shadow-sm p-8 sm:p-10 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Need our catalog?</h2>
            <p className="text-gray-600 mb-6">
              Browse our complete range of laboratory and imaging products
            </p>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white font-semibold rounded-xl px-8">
              <Link to="/products">View Our Products</Link>
            </Button>
          </div>
        </div>
      </section>

      <PublicFooter productCategories={categories} />
    </div>
  );
}
