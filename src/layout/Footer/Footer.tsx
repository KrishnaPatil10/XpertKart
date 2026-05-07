import { LABELS } from "@/config/constants/Label";

export const Footer = () => {
  return (
    <footer className="bg-ee-charcoal border-t mt-10 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white">{LABELS.FOOTER.COPYRIGHT}</p>

          <div className="flex gap-4 text-sm text-white/70">
            <a href="#" className="hover:text-blue-500">
              {LABELS.FOOTER.PRIVACY_POLICY}
            </a>
            <a href="#" className="hover:text-blue-500">
              {LABELS.FOOTER.TERMS_OF_SERVICE}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
