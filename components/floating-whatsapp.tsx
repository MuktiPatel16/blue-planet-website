
import { MessageCircle } from 'lucide-react'
import { company } from '@/lib/company'

export function FloatingWhatsApp() {
    return (
        <a
            href={company.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Blue Planet International on WhatsApp"
            className="floating-whatsapp"
        >
            <MessageCircle size={25} strokeWidth={2} />
            <span>Chat with us</span>
        </a>
    )
}
