import { Coffee, MapPin, Phone, Mail } from "lucide-react";
import { Link } from "wouter";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground py-16" data-testid="footer">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <Coffee className="h-8 w-8" />
              <span className="text-3xl font-serif font-bold" data-testid="text-footer-brand">Krishna Caffe</span>
            </div>
            <p className="text-lg opacity-90 mb-6 max-w-md" data-testid="text-footer-description">
              Creating memorable coffee experiences since 2018. Where tradition meets innovation, one cup at a time.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="bg-white bg-opacity-20 p-3 rounded-full hover:bg-opacity-30 transition-all duration-300"
                data-testid="link-footer-facebook"
              >
                <i className="fab fa-facebook-f"></i>
              </a>
              <a 
                href="#" 
                className="bg-white bg-opacity-20 p-3 rounded-full hover:bg-opacity-30 transition-all duration-300"
                data-testid="link-footer-instagram"
              >
                <i className="fab fa-instagram"></i>
              </a>
              <a 
                href="#" 
                className="bg-white bg-opacity-20 p-3 rounded-full hover:bg-opacity-30 transition-all duration-300"
                data-testid="link-footer-twitter"
              >
                <i className="fab fa-twitter"></i>
              </a>
              <a 
                href="#" 
                className="bg-white bg-opacity-20 p-3 rounded-full hover:bg-opacity-30 transition-all duration-300"
                data-testid="link-footer-youtube"
              >
                <i className="fab fa-youtube"></i>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-serif font-bold mb-6" data-testid="text-footer-quick-links-title">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link 
                  href="/" 
                  className="opacity-90 hover:opacity-100 transition-opacity duration-300"
                  data-testid="link-footer-home"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link 
                  href="/menu" 
                  className="opacity-90 hover:opacity-100 transition-opacity duration-300"
                  data-testid="link-footer-menu"
                >
                  Menu
                </Link>
              </li>
              <li>
                <Link 
                  href="/booking" 
                  className="opacity-90 hover:opacity-100 transition-opacity duration-300"
                  data-testid="link-footer-booking"
                >
                  Book Table
                </Link>
              </li>
              <li>
                <Link 
                  href="/about" 
                  className="opacity-90 hover:opacity-100 transition-opacity duration-300"
                  data-testid="link-footer-about"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link 
                  href="/contact" 
                  className="opacity-90 hover:opacity-100 transition-opacity duration-300"
                  data-testid="link-footer-contact"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-serif font-bold mb-6" data-testid="text-footer-contact-title">Contact Info</h3>
            <ul className="space-y-3 text-sm opacity-90">
              <li className="flex items-center">
                <MapPin className="h-4 w-4 mr-3" />
                <span data-testid="text-footer-address">123 Coffee Street, Mumbai</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-4 w-4 mr-3" />
                <span data-testid="text-footer-phone">+91 98765 43210</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-4 w-4 mr-3" />
                <span data-testid="text-footer-email">hello@krishnacaffe.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white border-opacity-20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm opacity-90" data-testid="text-footer-copyright">
            &copy; {currentYear} Krishna Caffe. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a 
              href="#" 
              className="text-sm opacity-90 hover:opacity-100 transition-opacity duration-300"
              data-testid="link-footer-privacy"
            >
              Privacy Policy
            </a>
            <a 
              href="#" 
              className="text-sm opacity-90 hover:opacity-100 transition-opacity duration-300"
              data-testid="link-footer-terms"
            >
              Terms of Service
            </a>
            <a 
              href="#" 
              className="text-sm opacity-90 hover:opacity-100 transition-opacity duration-300"
              data-testid="link-footer-cookies"
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
