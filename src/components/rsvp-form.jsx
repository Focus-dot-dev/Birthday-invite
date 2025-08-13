"use client"

import { useState } from "react"
import { motion } from "framer-motion"

export default function RsvpForm({ onRsvp }) {
    const [formData, setFormData] = useState({
        name: "",
        attending: "yes",
        guests: "0",
        message: "",
    })

    const [submitted, setSubmitted] = useState(false)

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        const newGuest = {
            id: Date.now().toString(),
            name: formData.name,
            attending: formData.attending === "yes",
            additionalGuests: Number.parseInt(formData.guests),
            message: formData.message,
            rsvpDate: new Date().toISOString(),
        }

        onRsvp(newGuest)
        setSubmitted(true)

        // Reset form after 3 seconds
        setTimeout(() => {
            setFormData({
                name: "",
                attending: "yes",
                guests: "0",
                message: "",
            })
            setSubmitted(false)
        }, 3000)
    }

    return (
        <div id="rsvp" className="bg-white/90 rounded-xl shadow-xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">RSVP</h2>

            {submitted ? (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-8">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg
                            className="w-8 h-8 text-green-500"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-medium text-gray-800 mb-2">Thank You!</h3>
                    <p className="text-gray-600">Your RSVP has been submitted successfully.</p>
                </motion.div>
            ) : (
                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                                Your Name*
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                            />
                        </div>


                        <div>
                            <label htmlFor="attending" className="block text-sm font-medium text-gray-700 mb-1">
                                Will you attend?*
                            </label>
                            <select
                                id="attending"
                                name="attending"
                                required
                                value={formData.attending}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                            >
                                <option value="yes">Yes, I'll be there!</option>
                                <option value="no">Sorry, I can't make it</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="guests" className="block text-sm font-medium text-gray-700 mb-1">
                                Additional Guests
                            </label>
                            <select
                                id="guests"
                                name="guests"
                                value={formData.guests}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                            >
                                <option value="0">Just me</option>
                                <option value="1">+1 guest</option>
                                <option value="2">+2 guests</option>
                                <option value="3">+3 guests</option>
                            </select>
                        </div>

                        
                    </div>

                    <div className="mt-6">
                        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                            Message (Optional)
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            rows={3}
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Any message for the birthday person?"
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                        ></textarea>
                    </div>

                    <div className="mt-8 text-center">
                        <motion.button
                            type="submit"
                            
                            onClick={() => setSubmitted(false)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium px-8 py-3 rounded-full shadow-md cursor-pointer hover:shadow-lg transition-all "
                        >
                            Submit RSVP
                        </motion.button>
                    </div>
                </form>
            )}
        </div>
    )
}
