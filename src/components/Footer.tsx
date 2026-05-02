export default function Footer() {
  return (
    <footer className="bg-white border-t border-zinc-200 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
        <div className="col-span-2 md:col-span-1 pr-6">
          <div className="flex items-center gap-2 mb-6">
            <span className="text-xl font-black tracking-tighter uppercase text-zinc-900">Gyanverse<span className="text-brand-600">.</span></span>
          </div>
          <p className="text-sm text-zinc-500 mb-6">
            The comprehensive operating system for ambitious coaching institutions.
          </p>
        </div>
        
        <div>
          <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-950 mb-4">Product</h4>
          <ul className="space-y-3 text-sm font-semibold tracking-wide uppercase text-zinc-400">
            <li><a href="#" className="hover:text-zinc-950">Features</a></li>
            <li><a href="#" className="hover:text-zinc-950">AI Paper Analysis</a></li>
            <li><a href="#" className="hover:text-zinc-950">Pricing</a></li>
            <li><a href="#" className="hover:text-zinc-950">Changelog</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-950 mb-4">Company</h4>
          <ul className="space-y-3 text-sm font-semibold tracking-wide uppercase text-zinc-400">
            <li><a href="#" className="hover:text-zinc-950">About Us</a></li>
            <li><a href="#" className="hover:text-zinc-950">Careers</a></li>
            <li><a href="#" className="hover:text-zinc-950">Contact</a></li>
            <li><a href="#" className="hover:text-zinc-950">Partners</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-950 mb-4">Legal</h4>
          <ul className="space-y-3 text-sm font-semibold tracking-wide uppercase text-zinc-400">
            <li><a href="#" className="hover:text-zinc-950">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-zinc-950">Terms of Service</a></li>
            <li><a href="#" className="hover:text-zinc-950">Security</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 border-t border-zinc-100 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-zinc-400">© 2026 Gyanverse Technologies. All rights reserved.</p>
        <div className="flex items-center gap-4 text-zinc-400">
          <a href="#" className="hover:text-zinc-600">Twitter</a>
          <a href="#" className="hover:text-zinc-600">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
