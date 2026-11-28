import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { Logo } from "./Logo";
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-editorial">
        <div className="footer-top" data-reveal>
          <div className="footer-lead">
            <p>Have an idea?</p>
            <a href="#contact">
              Let's build something
              <br />
              worth using. <ArrowUpRight size={24} />
            </a>
          </div>
          <div className="footer-links">
            <div>
              <strong>Explore</strong>
              <a href="#about">About</a>
              <a href="#services">Services</a>
              <a href="#work">Projects</a>
              <a href="#skills">Skills</a>
            </div>
            <div>
              <strong>Connect</strong>
              <a href="mailto:work@codewithrutwik.space">Email</a>
              <a
                href="https://www.linkedin.com/in/rutwiksakpal-dev/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a href="https://github.com/rutwiksakpal" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href="https://wa.me/919637782385" target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <Logo />
          <p>© {new Date().getFullYear()} Rutwik Sakpal. Made with purpose.</p>
          <div className="footer-social">
            <a href="mailto:work@codewithrutwik.space" aria-label="Email">
              <Mail size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/rutwiksakpal-dev/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="https://github.com/rutwiksakpal"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
