export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-poppins font-bold text-lg mb-4">About Us</h3>
            <p className="text-primary-100 text-sm leading-relaxed">
              Elders Helping connects communities to provide care and support for elderly citizens.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-poppins font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="text-primary-100 hover:text-white transition-colors">Home</a></li>
              <li><a href="#" className="text-primary-100 hover:text-white transition-colors">Browse Requests</a></li>
              <li><a href="#" className="text-primary-100 hover:text-white transition-colors">How It Works</a></li>
              <li><a href="#" className="text-primary-100 hover:text-white transition-colors">About</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-poppins font-bold text-lg mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-primary-100 hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="text-primary-100 hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-primary-100 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-primary-100 hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-poppins font-bold text-lg mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-primary-100">
              <li>Email: hello@eldershelping.org</li>
              <li>Phone: +91 1800-ELDERS</li>
              <li>Address: Bangalore, India</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-700 pt-8">
          {/* Social Links */}
          <div className="flex justify-center gap-4 mb-4">
            <a href="#" className="w-8 h-8 rounded-full bg-primary-700 hover:bg-primary-600 flex items-center justify-center transition-colors" aria-label="Facebook">
              <span className="text-xs font-bold">f</span>
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-primary-700 hover:bg-primary-600 flex items-center justify-center transition-colors" aria-label="Twitter">
              <span className="text-xs font-bold">𝕏</span>
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-primary-700 hover:bg-primary-600 flex items-center justify-center transition-colors" aria-label="Instagram">
              <span className="text-xs font-bold">ig</span>
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center text-primary-100 text-sm">
            <p>&copy; {currentYear} Elders Helping. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
