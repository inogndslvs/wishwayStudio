import { MessageCircle, ArrowRight } from "lucide-react";

// TODO: ganti dengan URL Saluran WhatsApp asli Wishway Studio
const WHATSAPP_CHANNEL_LINK = "https://whatsapp.com/channel/0029VaXXXXXXXXX";

const PLACEHOLDER =
  "Gabung ke Saluran WhatsApp kami untuk dapatkan info diskon khusus member dan lihat bocoran desain kaos terbaru setiap minggunya.";

export default function WhatsAppChannel() {
  return (
    <section className="py-12 md:py-16">
      <div className="max-w-full mx-auto px-4 md:px-8">
        <a
          href={WHATSAPP_CHANNEL_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="group bg-[#232323] rounded-[50px] p-2 md:p-3 flex flex-col sm:flex-row sm:items-center gap-3 shadow-lg hover:shadow-xl transition-shadow duration-300"
        >
          {/* Placeholder text */}
          <span className="flex items-start sm:items-center gap-3 flex-1 px-4 sm:px-5 py-3">
            <MessageCircle className="w-5 h-5 text-[#25D366] flex-shrink-0 mt-0.5 sm:mt-0" />
            <span className="text-sm md:text-base text-gray-400 leading-relaxed">
              {PLACEHOLDER}
            </span>
          </span>

          {/* Subscribe button */}
          <span className="bg-[#25D366] group-hover:bg-[#1DA851] transition-colors duration-300 text-white rounded-full uppercase tracking-[2px] text-[10px] md:text-[11px] font-bold px-8 py-4 flex items-center justify-center gap-2 flex-shrink-0">
            Subscribe
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </span>
        </a>
      </div>
    </section>
  );
}
