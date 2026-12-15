const heroImage = '/images/blog/hero.jpg' // set to null to hide the photo
const heroAlt = 'Describe the photo here'

export default function Hero() {
  return (
    <section className="bg-brand-50">
      <div
        className={`mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 md:py-20 ${
          heroImage ? 'md:grid-cols-2' : ''
        }`}
      >
        <div className={heroImage ? 'text-center md:text-left' : 'text-center'}>
          <p className="text-lg font-semibold text-brand-800">Beauty Beyond The Skin</p>
          <h1 className="mt-2 text-3xl font-extrabold leading-tight text-brand-900 md:text-5xl">
            A barrier-free society for people with albinism in Narok
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-800 md:text-xl">
            The Narok Albinism Association advocates for, engages, and empowers
            persons with albinism and other persons with disabilities across
            Narok County.
          </p>
          <div
            className={`mt-8 flex flex-col gap-4 sm:flex-row ${
              heroImage ? 'md:justify-start' : 'justify-center'
            }`}
          >
            <a
              href="#about"
              className="rounded-lg bg-brand-800 px-6 py-3 text-center text-lg font-semibold text-white hover:bg-brand-900"
            >
              Learn more
            </a>
            <a
              href="#contact"
              className="rounded-lg border-2 border-brand-800 px-6 py-3 text-center text-lg font-semibold text-brand-900 hover:bg-brand-100"
            >
              Contact us
            </a>
          </div>
        </div>

        {heroImage && (
          <img
            src={heroImage}
            alt={heroAlt}
            className="h-64 w-full rounded-2xl object-cover shadow md:h-96"
          />
        )}
      </div>
    </section>
  )
}
