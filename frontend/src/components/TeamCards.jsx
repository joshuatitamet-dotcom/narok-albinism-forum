function initials(name) {
  return name
    .replace(/^(Mr|Mrs|Ms|Dr|Hon)\.?\s+/i, '')
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export default function TeamCard({ person }) {
  return (
    <div className="rounded-xl bg-white p-6 text-center shadow">
      {person.photo ? (
        <img
          src={person.photo}
          alt={person.name}
          className="mx-auto h-28 w-28 rounded-full object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-brand-800 text-3xl font-bold text-white"
        >
          {initials(person.name)}
        </div>
      )}
      <h3 className="mt-4 text-xl font-bold text-gray-900">{person.name}</h3>
      <p className="mt-1 text-brand-800">{person.role}</p>
    </div>
  )
}