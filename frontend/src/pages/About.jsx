import TeamCard from '../components/TeamCards'
import { leadership, committee } from '../data/team'

const objectives = [
  'Lead advocacy for the recognition and protection of the rights of persons with disabilities.',
  'Help parents and caregivers of children with albinism understand the social and economic support their children need.',
  'Care for the environment through tree planting and environmental education, which also raises awareness about persons with disabilities.',
  'Give persons with disabilities a platform to showcase their talents and earn a livelihood.',
  'Create opportunities for persons with disabilities to work and produce alongside other talented people.',
  'Raise awareness of the opportunities available to persons with disabilities.',
  'Provide sports and recreation activities for the holistic development and well-being of persons with disabilities.',
  'Work with partners to address economic challenges and promote self-sufficiency.',
  'Raise community awareness of the rights and needs of persons with disabilities through radio talk shows, meetings, and campaigns.',
  'Run targeted health programs that promote well-being and awareness.',
]

const values = [
  'Equity and equality',
  'Accountability',
  'Transparency',
  'Professionalism and hard work',
  'Respect for humanity',
  'Social justice',
  'Collaboration',
]

export default function About() {
  return (
    <>
      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14">
          <h1 className="text-3xl font-bold text-brand-900 md:text-5xl">About us</h1>
          <p className="mt-4 text-lg leading-relaxed text-gray-800">
            The Narok Albinism Association (NAA) is a non-profit community based
            organization formed to advocate for, engage, and empower persons
            with albinism and other persons with disabilities. Our office is at
            the William Ole Ntimama Stadium, ground floor, in Narok County,
            Rift Valley, Kenya.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl bg-brand-50 p-6">
              <h2 className="text-xl font-bold text-brand-900">Our vision</h2>
              <p className="mt-2 text-lg text-gray-800">A barrier-free society.</p>
            </div>
            <div className="rounded-xl bg-brand-50 p-6">
              <h2 className="text-xl font-bold text-brand-900">Our mission</h2>
              <p className="mt-2 text-lg text-gray-800">
                To promote equal access to basic services such as education,
                healthcare, political participation, and economic freedom for
                people with disabilities, through advocacy, awareness, and
                sensitization.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50">
        <div className="mx-auto max-w-4xl px-4 py-14">
          <h2 className="text-2xl font-bold text-brand-900 md:text-3xl">Our story</h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-800">
            NAA was founded in November 2017 and fully registered in 2020. We
            saw that the Narok County community knew little about albinism and
            the challenges faced by persons with disabilities. People with
            albinism and families raising children with disabilities were
            stigmatized and often hidden away, which kept them from accessing
            social services. We formed the association to give them a voice,
            fight for their rights, and protect their interests at county and
            national level.
          </p>

          <h2 className="mt-10 text-2xl font-bold text-brand-900 md:text-3xl">
            The challenge we work on
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-800">
            Discrimination leaves many people with albinism isolated and
            without proper care. Because the skin has no protective melanin, it
            is very vulnerable to the sun, and skin cancer is a leading cause
            of death for people with albinism in Sub-Saharan Africa. Sun
            protection such as sunscreen and protective clothing is often
            unaffordable, and low vision limits schooling and pushes many into
            work outdoors in the sun.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-gray-800">
            We respond through awareness rallies and training workshops for
            parents and caregivers, by distributing sun protective gear across
            the county, and by making sure persons with disabilities are
            included in government and non-governmental programs.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14">
          <h2 className="text-2xl font-bold text-brand-900 md:text-3xl">Our objectives</h2>
          <ul className="mt-6 list-disc space-y-3 pl-6 text-lg text-gray-800">
            {objectives.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-brand-50">
        <div className="mx-auto max-w-4xl px-4 py-14">
          <h2 className="text-2xl font-bold text-brand-900 md:text-3xl">Our core values</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {values.map((v) => (
              <li
                key={v}
                className="rounded-full bg-white px-5 py-2 text-lg font-semibold text-brand-900 shadow"
              >
                {v}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-2xl font-bold text-brand-900 md:text-3xl">Our team</h2>
          <p className="mt-3 max-w-3xl text-lg text-gray-800">
            A board oversees the association, and a program director leads teams
            for finance and administration, human resources, monitoring and
            evaluation, communications, resource mobilization, and our program
            areas, supported by field officers, volunteers, and interns.
          </p>

          <h3 className="mt-10 text-xl font-bold text-gray-900">Leadership</h3>
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {leadership.map((p) => (
              <TeamCard key={p.name} person={p} />
            ))}
          </div>

          {committee.length > 0 && (
            <>
              <h3 className="mt-12 text-xl font-bold text-gray-900">Committee</h3>
              <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {committee.map((p) => (
                  <TeamCard key={p.name} person={p} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  )
}
