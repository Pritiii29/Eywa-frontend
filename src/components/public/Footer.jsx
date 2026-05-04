import { Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import footerBg from '../../assets/footer-bg.png'

// Custom Brand Icons since current lucide-react version (v1.14.0) lacks them
const FacebookIcon = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
)

const TwitterIcon = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
)

const YoutubeIcon = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
)

const InstagramIcon = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
)

export function Footer() {
  return (
    <footer className="relative bg-[#0a1a2f] text-slate-300">
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none bg-cover bg-center"
        style={{ backgroundImage: `url(${footerBg})` }}
      ></div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: About Us */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-white">About Us</h3>
              <div className="mt-2 h-0.5 w-10 bg-cyan-500"></div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Required honoured trifling eat pleasure man relation. Assurance yet bed was improving
              furniture man. Distrusts delighted
            </p>
            <button className="flex items-center gap-2 rounded-md bg-cyan-600 px-6 py-3 text-sm font-bold text-white transition-all hover:bg-cyan-700">
              <Plus size={18} /> BLOOD BANK
            </button>
            <div className="flex items-center gap-4 pt-2">
              <span className="text-sm font-bold text-white">Get Us:</span>
              <div className="flex gap-4">
                <a href="#" className="transition-colors hover:text-cyan-500">
                  <FacebookIcon size={18} />
                </a>
                <a href="#" className="transition-colors hover:text-cyan-500">
                  <TwitterIcon size={18} />
                </a>
                <a href="#" className="transition-colors hover:text-cyan-500">
                  <YoutubeIcon size={18} />
                </a>
                <a href="#" className="transition-colors hover:text-cyan-500">
                  <InstagramIcon size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Department */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-white">Department</h3>
              <div className="mt-2 h-0.5 w-10 bg-cyan-500"></div>
            </div>
            <ul className="space-y-4 text-sm">
              <li>
                <Link to="#" className="transition-colors hover:text-cyan-500">
                  Medicine and Health
                </Link>
              </li>
              <li>
                <Link to="#" className="transition-colors hover:text-cyan-500">
                  Dental Care
                </Link>
              </li>
              <li>
                <Link to="#" className="transition-colors hover:text-cyan-500">
                  Eye Treatment
                </Link>
              </li>
              <li>
                <Link to="#" className="transition-colors hover:text-cyan-500">
                  Children Chare
                </Link>
              </li>
              <li>
                <Link to="#" className="transition-colors hover:text-cyan-500">
                  Traumatology
                </Link>
              </li>
              <li>
                <Link to="#" className="transition-colors hover:text-cyan-500">
                  X-ray
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Useful Links */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-white">Useful Links</h3>
              <div className="mt-2 h-0.5 w-10 bg-cyan-500"></div>
            </div>
            <ul className="space-y-4 text-sm">
              <li>
                <Link to="#" className="transition-colors hover:text-cyan-500">
                  Ambulance
                </Link>
              </li>
              <li>
                <Link to="#" className="transition-colors hover:text-cyan-500">
                  Emergency
                </Link>
              </li>
              <li>
                <Link to="#" className="transition-colors hover:text-cyan-500">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="#" className="transition-colors hover:text-cyan-500">
                  Project
                </Link>
              </li>
              <li>
                <Link to="#" className="transition-colors hover:text-cyan-500">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="#" className="transition-colors hover:text-cyan-500">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Our Branches */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-white">Our Branches</h3>
              <div className="mt-2 h-0.5 w-10 bg-cyan-500"></div>
            </div>
            <div className="space-y-6 text-sm">
              <div className="space-y-2">
                <p className="font-bold text-white underline decoration-cyan-500 underline-offset-4">
                  ACMH Hospital:
                </p>
                <p className="text-slate-400">4992 Bryan Avenue, Prior Lake, Minnesota</p>
                <p className="text-slate-400">Phone: 651-379-4698</p>
              </div>
              <div className="space-y-2">
                <p className="font-bold text-white underline decoration-cyan-500 underline-offset-4">
                  Central Hospital:
                </p>
                <p className="text-slate-400">2001 Kia Magentis, Prior Lake, Minnesota</p>
                <p className="text-slate-400">Phone: 651-379-4698</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800 bg-[#081526]/50 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} <span className="font-bold text-white">Clinicom</span>. All
            Rights Reserved by <span className="text-white">validtemplates</span>
          </p>
          <div className="flex gap-6 text-sm font-medium">
            <Link to="#" className="text-cyan-500 hover:text-cyan-400 transition-colors">
              Terms
            </Link>
            <Link to="#" className="text-white hover:text-cyan-500 transition-colors">
              Privacy
            </Link>
            <Link to="#" className="text-white hover:text-cyan-500 transition-colors">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}


