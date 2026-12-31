import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function ContactSection() {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <p className="text-[11.5px] font-bold tracking-[0.2em] uppercase text-[#2563EB]">
        Get In Touch
      </p>
      <h1 className="text-[32px] sm:text-[40px] font-extrabold text-[#0C1B22] mt-2">
        Contact Poshya Foods
      </h1>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="p-6 rounded-lg border border-[#E8ECEF] bg-[#F8F9FA] flex items-start gap-3.5">
          <Phone className="w-5 h-5 text-[#2563EB] mt-0.5 shrink-0" />
          <div>
            <p className="font-bold text-[#0C1B22]">Phone &amp; WhatsApp</p>
            <p className="text-[14px] text-[#5C676E] mt-1">+91 98924 60926</p>
          </div>
        </div>
        <div className="p-6 rounded-lg border border-[#E8ECEF] bg-[#F8F9FA] flex items-start gap-3.5">
          <Mail className="w-5 h-5 text-[#2563EB] mt-0.5 shrink-0" />
          <div>
            <p className="font-bold text-[#0C1B22]">Email</p>
            <p className="text-[14px] text-[#5C676E] mt-1">poshyafoods2026@gmail.com</p>
          </div>
        </div>
        <div className="p-6 rounded-lg border border-[#E8ECEF] bg-[#F8F9FA] flex items-start gap-3.5">
          <MapPin className="w-5 h-5 text-[#2563EB] mt-0.5 shrink-0" />
          <div>
            <p className="font-bold text-[#0C1B22]">Location</p>
            <p className="text-[14px] text-[#5C676E] mt-1">Main Thane, Maharashtra - 421306</p>
          </div>
        </div>
        <div className="p-6 rounded-lg border border-[#E8ECEF] bg-[#F8F9FA] flex items-start gap-3.5">
          <Clock className="w-5 h-5 text-[#2563EB] mt-0.5 shrink-0" />
          <div>
            <p className="font-bold text-[#0C1B22]">Support Hours</p>
            <p className="text-[14px] text-[#5C676E] mt-1">Mon – Sat, 10:00 AM – 6:00 PM</p>
          </div>
        </div>
      </div>
    </section>
  );
}
