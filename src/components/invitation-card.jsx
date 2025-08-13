"use client"
import { motion } from "framer-motion"
import { Cake, Calendar, Clock, MapPin } from "lucide-react"

export default function InvitationCard({ birthdayDetails }) {
  const { name, age, date, time, location, address, message, rsvpDeadline } = birthdayDetails

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="bg-gradient-to-r from-black to-yellow-300 py-8 px-6 text-center text-purple-500 relative">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 20,
            delay: 0.2,
          }}
          className="absolute -top-6 -right-6 bg-yellow-400 w-24 h-24 rounded-full flex items-center justify-center transform rotate-12 shadow-lg"
        >
          <span className="text-black font-bold text-4xl">{age}</span>
        </motion.div>

        <h3 className="text-xl font-medium opacity-90">You're Invited to</h3>
        <motion.h1
          className="text-4xl md:text-5xl font-bold mt-2 mb-3"
          animate={{
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "reverse",
          }}
        >
          {name}' {age}th Birthday!
        </motion.h1>
        <div className="w-24 h-1 bg-white/50 mx-auto rounded-full"></div>
      </div>

      {/* Details */}
      <div className="p-6 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div className="flex items-start gap-4" whileHover={{ x: 5 }}>
            <Calendar className="text-purple-500 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-gray-800">Date</h3>
              <p className="text-gray-600">{date}</p>
            </div>
          </motion.div>

          <motion.div className="flex items-start gap-4" whileHover={{ x: 5 }}>
            <Clock className="text-purple-500 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-gray-800">Time</h3>
              <p className="text-gray-600">{time}</p>
            </div>
          </motion.div>

          <motion.div className="flex items-start gap-4" whileHover={{ x: 5 }}>
            <MapPin className="text-purple-500 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-gray-800">Location</h3>
              <p className="text-gray-600">{location}</p>
              <p className="text-gray-500 text-sm">{address}</p>
            </div>
          </motion.div>

          <motion.div className="flex items-start gap-4" whileHover={{ x: 5 }}>
            <Cake className="text-purple-500 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-gray-800">RSVP By</h3>
              <p className="text-gray-600">{rsvpDeadline}</p>
            </div>
          </motion.div>
        </div>

        <div className="mt-8 border-t border-gray-100 pt-6">
          <h3 className="font-semibold text-gray-800 mb-3">Message</h3>
          <p className="text-gray-600 leading-relaxed">{message}</p>
        </div>

        <div className="mt-8 text-center">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <a
              href="#rsvp"
              className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium px-8 py-3 rounded-full shadow-md hover:shadow-lg transition-all"
            >
              RSVP Now
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
