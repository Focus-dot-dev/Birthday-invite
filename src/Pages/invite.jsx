"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Confetti } from "../components/confetti.jsx"
import InvitationCard from "../components/invitation-card.jsx"
import RsvpForm from "../components/rsvp-form.jsx"
import GuestList from "../components/guest-list.jsx"

export default function BirthdayInvitation() {
  const [showConfetti, setShowConfetti] = useState(false)
  const [guests, setGuests] = useState([])
  const [showGuestList, setShowGuestList] = useState(false)
  const [password, setPassword] = useState("")
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  // Birthday details - customize these!
  const birthdayDetails = {
    name: "Cassius",
    age: 40,
    date: "Saturday, August 2, 2025",
    time: "4:00 PM CDT",
    location: "D'SOJ CENTER",
    address: "2703 S TEXAS 6, SUITE 175, HOUSTON, TX 77082",
    message:
      `You are cordially invited to join us in celebrating Mr Cassius! It's a gathering of family,loyalty and legacy. Sharp suits, strong drinks, and unforgettable memories await.This is a BLACK TIE event. Let's raise a glass to the journey so far and the empire still to build`,
    hostContact: "dabilzonly@gmail.com",
    adminPassword: "birthday2025", // For accessing guest list
  }

  useEffect(() => {
    // Show confetti after a short delay when the page loads
    const timer = setTimeout(() => {
      setShowConfetti(true)

      // Hide confetti after 5 seconds
      setTimeout(() => {
        setShowConfetti(false)
      }, 5000)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  const handleRsvp = (guest) => {
    setGuests((prev) => [...prev, guest])
    // Show confetti for successful RSVP
    setShowConfetti(true)
    setTimeout(() => {
      setShowConfetti(false)
    }, 3000)
  }

  const handlePasswordSubmit = (e) => {
    e.preventDefault()
    if (password === birthdayDetails.adminPassword) {
      setIsAuthenticated(true)
    } else {
      alert("Incorrect password")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-300 to-purple-600 py-12 px-4 relative overflow-hidden">
      {showConfetti && <Confetti />}

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-10 left-10 w-20 h-20 rounded-full bg-pink-300 opacity-50"
          animate={{
            y: [0, 20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            repeat: Number.POSITIVE_INFINITY,
            duration: 5,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-32 h-32 rounded-full bg-purple-300 opacity-50"
          animate={{
            y: [0, -30, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            repeat: Number.POSITIVE_INFINITY,
            duration: 7,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-1/3 right-1/4 w-16 h-16 rounded-full bg-yellow-300 opacity-40"
          animate={{
            x: [0, 20, 0],
            y: [0, -20, 0],
          }}
          transition={{
            repeat: Number.POSITIVE_INFINITY,
            duration: 6,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <InvitationCard birthdayDetails={birthdayDetails} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-12"
        >
          <RsvpForm onRsvp={handleRsvp} />
        </motion.div>

        <div className="mt-16 text-center">
          <button
            onClick={() => setShowGuestList(!showGuestList)}
            className="text-purple-600 underline text-sm hover:text-purple-800"
          >
            {showGuestList ? "Hide Guest Management" : "Event Host Access"}
          </button>

          {showGuestList && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-4 bg-white/80 p-6 rounded-lg shadow-lg"
            >
              {!isAuthenticated ? (
                <form onSubmit={handlePasswordSubmit} className="max-w-xs mx-auto">
                  <h3 className="text-lg font-medium mb-4">Enter Host Password</h3>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full p-2 border rounded mb-4"
                    placeholder="Password"
                  />
                  <button type="submit" className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700">
                    Access Guest List
                  </button>
                </form>
              ) : (
                <GuestList guests={guests} />
              )}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
