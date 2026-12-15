import { Link } from 'react-router-dom'
export default function About() {
  return (
    <section id="about" className="scroll-mt-16 bg-white">
      <div className="mx-auto max-w-4xl px-4 py-14">
        <h2 className="text-2xl font-bold text-brand-900 md:text-4xl">About us</h2>
        <p className="mt-4 text-lg leading-relaxed text-gray-800">
          The Narok Albinism Association (NAA) is a non-profit community based
          organization founded in November 2017 and fully registered in 2020.
          We advocate for, engage, and empower persons with albinism, and we
          stand up for the rights of persons with disabilities at county and
          national level.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-gray-800">
          We began because many people in Narok County knew little about
          albinism, and people with albinism and their caregivers were
          stigmatized and often hidden away, unable to reach the services they
          need. We work to remove myths and misconceptions, teach skin care to
          prevent skin cancer, and make sure persons with disabilities are
          included in government and non-governmental programs.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl bg-brand-50 p-6">
            <h3 className="text-xl font-bold text-brand-900">Our vision</h3>
            <p className="mt-2 text-lg text-gray-800">A barrier-free society.</p>
          </div>
          <div className="rounded-xl bg-brand-50 p-6">
            <h3 className="text-xl font-bold text-brand-900">Our mission</h3>
            <p className="mt-2 text-lg text-gray-800">
              To promote equal access to basic services such as education,
              healthcare, political participation, and economic freedom for
              people with disabilities, through advocacy, awareness, and
              sensitization.
            </p>
            <Link to="/about" className="mt-8 inline-block font-semibold text-brand-800 underline">
  Read more about us →
</Link>
          </div>
        </div>
      </div>
    </section>
  )
}