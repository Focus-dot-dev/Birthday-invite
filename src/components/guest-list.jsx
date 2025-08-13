"use client"

import { useState } from "react"

export default function GuestList({ guests }) {
  const [filter, setFilter] = useState("all")

  const filteredGuests = guests.filter((guest) => {
    if (filter === "attending") return guest.attending
    if (filter === "not-attending") return !guest.attending
    return true
  })

  const totalAttending = guests.reduce((acc, guest) => {
    return acc + (guest.attending ? 1 + guest.additionalGuests : 0)
  }, 0)

  const totalResponded = guests.length

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Guest List</h2>

      <div className="bg-purple-50 p-4 rounded-lg mb-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="text-center p-3 bg-white rounded-lg shadow-sm">
          <p className="text-sm text-gray-500">Total Responses</p>
          <p className="text-2xl font-bold text-purple-600">{totalResponded}</p>
        </div>
        <div className="text-center p-3 bg-white rounded-lg shadow-sm">
          <p className="text-sm text-gray-500">Attending</p>
          <p className="text-2xl font-bold text-green-600">{guests.filter((g) => g.attending).length}</p>
        </div>
        <div className="text-center p-3 bg-white rounded-lg shadow-sm">
          <p className="text-sm text-gray-500">Total Guests</p>
          <p className="text-2xl font-bold text-blue-600">{totalAttending}</p>
        </div>
      </div>

      <div className="flex justify-between items-center mb-4">
        <div className="flex space-x-2">
          <button
            onClick={() => setFilter("all")}
            className={`px-3 py-1 text-sm rounded-full ${
              filter === "all" ? "bg-purple-600 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter("attending")}
            className={`px-3 py-1 text-sm rounded-full ${
              filter === "attending" ? "bg-green-600 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Attending
          </button>
          <button
            onClick={() => setFilter("not-attending")}
            className={`px-3 py-1 text-sm rounded-full ${
              filter === "not-attending" ? "bg-red-600 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Not Attending
          </button>
        </div>

        <button
          onClick={() => {
            const csv = [
              [
                "Name",
                "Email",
                "Phone",
                "Attending",
                "Additional Guests",
                "Dietary Restrictions",
                "Message",
                "RSVP Date",
              ],
              ...guests.map((g) => [
                g.name,
                g.email,
                g.phone,
                g.attending ? "Yes" : "No",
                g.additionalGuests.toString(),
                g.dietaryRestrictions,
                g.message,
                new Date(g.rsvpDate).toLocaleString(),
              ]),
            ]
              .map((row) => row.map((cell) => `"${cell}"`).join(","))
              .join("\n")

            const blob = new Blob([csv], { type: "text/csv" })
            const url = URL.createObjectURL(blob)
            const a = document.createElement("a")
            a.href = url
            a.download = "guest-list.csv"
            document.body.appendChild(a)
            a.click()
            document.body.removeChild(a)
          }}
          className="text-sm bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded-full text-gray-700"
        >
          Export CSV
        </button>
      </div>

      {filteredGuests.length === 0 ? (
        <div className="text-center py-8 text-gray-500">No guests found.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg overflow-hidden">
            <thead className="bg-gray-100">
              <tr>
                <th className="py-2 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th className="py-2 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Email
                </th>
                <th className="py-2 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="py-2 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Guests
                </th>
                <th className="py-2 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  RSVP Date
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredGuests.map((guest) => (
                <tr key={guest.id} className="hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm">{guest.name}</td>
                  <td className="py-3 px-4 text-sm">{guest.email}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        guest.attending ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                      }`}
                    >
                      {guest.attending ? "Attending" : "Not Attending"}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm">{guest.additionalGuests}</td>
                  <td className="py-3 px-4 text-sm text-gray-500">{new Date(guest.rsvpDate).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
