import SocialLinks from './SocialLinks'

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-16 bg-brand-900 text-white">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-bold">Contact us</h2>
        <ul className="mt-4 space-y-2 text-lg">
          <li>
            Email:{' '}
            <a className="underline" href="mailto:narokalbinismassociation@gmail.com">
              narokalbinismassociation@gmail.com
            </a>
          </li>
          <li>
            Phone:{' '}
            <a className="underline" href="tel:+254725814072">
              +254 725 814 072
            </a>
          </li>
          <li>Office: William Ole Ntimama Stadium, ground floor, Narok</li>
          <li>P.O. Box 23-20500, Narok, Kenya</li>
        </ul>
        <div className="mt-6">
          <SocialLinks variant="dark" />
        </div>
        <p className="mt-8 border-t border-brand-700 pt-4 text-sm text-brand-100">
          © {new Date().getFullYear()} Narok Albinism Association. All rights reserved.
        </p>
      </div>
    </footer>
  )
}