interface UserCardProps {
  name: string
  age: number
  email: string
  isActive?: boolean
}

export default function UserCard({ name, age, email }: UserCardProps) {
  return (
    <div className="rounded-lg border p-4">
      <h2 className="text-xl font-bold">{name}</h2>
      <p className="text-gray-600">Age: {age}</p>
      <p className="text-gray-600">{email}</p>
    </div>
  )
}
