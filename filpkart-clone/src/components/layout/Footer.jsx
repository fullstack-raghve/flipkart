export function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 mt-8">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-2 sm:grid-cols-4 gap-6 text-sm">
        <div>
          <h3 className="text-gray-100 font-semibold mb-3 uppercase text-xs tracking-wider">About</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white transition-colors">About Flipkart</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Corporate Information</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-gray-100 font-semibold mb-3 uppercase text-xs tracking-wider">Help</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white transition-colors">Payments</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Shipping</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Cancellation & Returns</a></li>
            <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-gray-100 font-semibold mb-3 uppercase text-xs tracking-wider">Policy</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white transition-colors">Return Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Terms of Use</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-gray-100 font-semibold mb-3 uppercase text-xs tracking-wider">Social</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white transition-colors">Facebook</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
            <li><a href="#" className="hover:text-white transition-colors">YouTube</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-700 py-4">
        <p className="text-center text-xs text-gray-500">
          © 2026 Flipkart Clone — Built with React, Vite & TanStack Query
        </p>
      </div>
    </footer>
  );
}
