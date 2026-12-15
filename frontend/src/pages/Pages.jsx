import SocialLinks from '../components/SocialLinks'

const programs = [
  {
    title: 'Economic empowerment',
    text: "We identify the needs of members and others seeking support, and work with partners to help persons with disabilities become economically independent.",
  },
  {
    title: 'Health and well-being',
    text: "We promote access to healthcare and health awareness, and we advocate for the sexual and reproductive health rights of women and girls with disabilities.",
  },
  {
    title: 'Climate change initiative',
    text: "Through tree planting and environmental education, we promote care for the environment and use these events to raise awareness about persons with disabilities.",
  },
  {
    title: 'Education',
    text: "We train head teachers and caregivers, push for accessible and inclusive schools, and help learners with disabilities get assistive technology.",
  },
]

const support = [
  'Awareness and sensitization on the challenges facing persons with albinism',
  'Distribution of sun protective gear',
  'Guidance on registering with the National Council for Persons with Disabilities (NCPWD) to receive government services',
  'Help registering self-help groups with the Ministry of Social Services',
  'Referrals for skin cancer treatment',
  'Distribution of sanitary towels to girls and women',
  'Radio talk shows and community meetings on the rights and needs of persons with disabilities',
]

export default function Pages() {
  return (
    <>
      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14">
          <h1 className="text-3xl font-bold text-brand-900 md:text-5xl">Pages</h1>

          <h2 className="mt-8 text-2xl font-bold text-brand-900">Understanding albinism</h2>
          <p className="mt-3 text-lg leading-relaxed text-gray-800">
            Albinism is an inherited condition in which the body makes little or
            no melanin, the pigment that gives color to skin, hair, and eyes.
            Without melanin, skin burns easily and the risk of skin cancer is
            high, and many people with albinism have low vision.
          </p>
          <p className="mt-3 text-lg leading-relaxed text-gray-800">
            Albinism is not a curse, it is not an illness, and it cannot be
            passed on by touch. With sun protection, regular skin checks, and
            eye care, people with albinism can live full and healthy lives.
          </p>
        </div>
      </section>

      <section className="bg-gray-50">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-2xl font-bold text-brand-900 md:text-3xl">Our programs</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {programs.map((p) => (
              <div key={p.title} className="rounded-xl bg-white p-6 shadow">
                <h3 className="text-xl font-bold text-gray-900">{p.title}</h3>
                <p className="mt-3 text-gray-800">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14">
          <h2 className="text-2xl font-bold text-brand-900 md:text-3xl">
            Resources and support
          </h2>
          <ul className="mt-6 list-disc space-y-3 pl-6 text-lg text-gray-800">
            {support.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-brand-50">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-2xl font-bold text-brand-900 md:text-3xl">
            Follow us on social media
          </h2>
          <p className="mb-6 mt-3 text-lg text-gray-800">
            Stay connected for news, stories, and events.
          </p>
          <SocialLinks />
        </div>
      </section>
    </>
  )
}