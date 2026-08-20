import { whatsappLink } from "@/lib/site-config";

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink("Hi Arovea Media Works, I'd like to enquire about a project.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 ring-1 ring-black/15 transition-transform duration-300 hover:scale-105"
    >
      <svg viewBox="0 0 32 32" width="24" height="24" fill="currentColor" aria-hidden="true">
        <path d="M16.02 3C9.4 3 4 8.36 4 14.98c0 2.34.65 4.53 1.78 6.4L4 29l7.86-1.72a12.9 12.9 0 0 0 4.16.69h.01c6.62 0 12-5.36 12-11.98C28.03 8.36 22.65 3 16.02 3Zm0 21.9h-.01a10 10 0 0 1-4.93-1.35l-.35-.21-3.9.85.86-3.75-.23-.38a9.96 9.96 0 0 1-1.51-5.28C5.95 9.5 10.44 5 16.02 5c2.66 0 5.16 1.04 7.04 2.93a9.9 9.9 0 0 1 2.92 7.05c0 5.5-4.5 9.92-9.96 9.92Zm5.46-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.24-.46-2.36-1.46-.87-.78-1.46-1.73-1.63-2.03-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.09 3.2 5.07 4.48.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
      </svg>
    </a>
  );
}
