import { Container } from "../shared/container"; // Check if file is container.tsx or Container.tsx
import { navItems } from "./navbar"; // Make sure you added 'export' in Navbar.tsx
import { NavItem } from "../shared/Navitem";

export const Footer = () => {
const currentYear = new Date().getFullYear();

  return (
    <footer className="relative pt-16 pb-10 rounded-t-3xl bg-box-bg">
      <Container className="pb-8">
        <div className="flex flex-col md:flex-row justify-between items-center border-b border-box-border pb-8">
          {/* Logo Section */}
          <div className="flex items-center gap-3 mb-4 md:mb-0">
            <img 
              src="/assets/icon.svg" 
              className="w-7 h-7" 
              alt="EdgeAI Logo" 
            />
            <span className="text-lg font-semibold text-heading-1">EdgeAI</span>
          </div>

        
          <ul className="flex flex-wrap justify-center gap-6 text-heading-2">
            {navItems.map((item, key) => (
              <NavItem key={key} href={item.href} text={item.text} />
            ))}
          </ul>
        </div>
     <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {currentYear} EliXerAI. All rights reserved.</p>
          </div>
      </Container>
    </footer>
  );
};