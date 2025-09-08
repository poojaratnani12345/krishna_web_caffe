import { Coffee } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <Coffee className="h-8 w-8" />
              <span className="text-3xl font-serif font-bold">Krishna Caffe</span>
            </div>
            <p className="text-lg opacity-90 mb-6 max-w-md">
              Creating memorable coffee experiences since 2018. Where tradition meets innovation, one cup at a time.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="bg-white bg-opacity-20 p-3 rounded-full hover:bg-opacity-30 transition-all duration-300"
                data-testid="social-facebook"
              >
                <i className="fab fa-facebook-f"></i>
              </a>
              <a
                href="#"
                className="bg-white bg-opacity-20 p-3 rounded-full hover:bg-opacity-30 transition-all duration-300"
                data-testid="social-instagram"
              >
                <i className="fab fa-instagram"></i>
              </a>
              <a
                href="#"
                className="bg-white bg-opacity-20 p-3 rounded-full hover:bg-opacity-30 transition-all duration-300"
                data-testid="social-twitter"
              >
                <i className="fab fa-twitter"></i>
              </a>
              <a
                href="#"
                className="bg-white bg-opacity-20 p-3 rounded-full hover:bg-opacity-30 transition-all duration-300"
                data-testid="social-youtube"
              >
                <i className="fab fa-youtube"></i>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-serif font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link 
                  href="/" 
                  className="opacity-90 hover:opacity-100 transition-opacity duration-300"
                  data-testid="footer-link-home"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link 
                  href="/menu" 
                  className="opacity-90 hover:opacity-100 transition-opacity duration-300"
                  data-testid="footer-link-menu"
                >
                  Menu
                </Link>
              </li>
              <li>
                <Link 
                  href="/booking" 
                  className="opacity-90 hover:opacity-100 transition-opacity duration-300"
                  data-testid="footer-link-booking"
                >
                  Book Table
                </Link>
              </li>
              <li>
                <Link 
                  href="/about" 
                  className="opacity-90 hover:opacity-100 transition-opacity duration-300"
                  data-testid="footer-link-about"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link 
                  href="/contact" 
                  className="opacity-90 hover:opacity-100 transition-opacity duration-300"
                  data-testid="footer-link-contact"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-serif font-bold mb-6">Contact Info</h3>
            <ul className="space-y-3 text-sm opacity-90">
              <li className="flex items-center">
                <i className="fas fa-map-marker-alt mr-3"></i>
                <span data-testid="footer-address">123 Coffee Street, Mumbai</span>
              </li>
              <li className="flex items-center">
                <i className="fas fa-phone mr-3"></i>
                <span data-testid="footer-phone">+91 98765 43210</span>
              </li>
              <li className="flex items-center">
                <i className="fas fa-envelope mr-3"></i>
                <span data-testid="footer-email">hello@krishnacaffe.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white border-opacity-20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm opacity-90" data-testid="footer-copyright">
            &copy; 2024 Krishna Caffe. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a
              href="#"
              className="text-sm opacity-90 hover:opacity-100 transition-opacity duration-300"
              data-testid="footer-privacy"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-sm opacity-90 hover:opacity-100 transition-opacity duration-300"
              data-testid="footer-terms"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-sm opacity-90 hover:opacity-100 transition-opacity duration-300"
              data-testid="footer-cookies"
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
