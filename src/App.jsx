import React, { useState, useRef } from 'react'
import ItineraryForm from './components/ItineraryForm'
import ItineraryPreview from './components/ItineraryPreview'
import generatePdfFromElement from './lib/generatePdf'

export default function App() {
  const [data, setData] = useState({
    title: 'My Trip Itinerary',
    name: '',
    startDate: '',
    endDate: '',
    travelers: 1,
    departure: '',
    arrival: '',
    duration: '',
  logo: null,
  destination: '',
    days: [
      { day: 1, date: '', headline: '', activities: { morning: [''], afternoon: [''], evening: [''] }, transport: '' }
    ],
    hotels: [ { name: '', checkIn: '', checkOut: '', nights: '', city: '' } ],
  // top-level activities used for Activity Table (city, activity)
  activities: [ { city: '', activity: '', type: 'Sightseeing', timeRequired: '2-3 Hours' } ],
    // flights: array of flight entries used by the Flight Summary and Inclusion Summary
    flights: [ { date: '', airline: '', flightNumber: '', from: '', to: '', travelClass: 'Economy', baggage: '20kg' } ],
    paymentPlan: [ { installment: 1, amount: '', dueDate: '' } ],
    // total amount (string or number). If empty, preview will sum paymentPlan amounts.
    totalAmount: '',
    // tcsCollected: string like 'Not Collected' or 'Collected'
    tcsCollected: '',
    // Visa details
    visa: { type: '', validity: '', processingDate: '' },
    inclusions: '',
    exclusions: ''
  })

  const previewRef = useRef()

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 bg-white p-6 rounded shadow">
          <h2 className="text-xl font-semibold mb-4">Itinerary Builder</h2>
          <ItineraryForm data={data} setData={setData} />
          <button
            onClick={() => generatePdfFromElement(previewRef.current, 'itinerary.pdf')}
            className="mt-4 w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700"
          >
            Get Itinerary
          </button>
        </div>

        <div className="md:col-span-2 bg-white p-6 rounded shadow">
          <h2 className="text-xl font-semibold mb-4">Preview</h2>
          <div ref={previewRef}>
            <ItineraryPreview data={data} />
          </div>
        </div>
      </div>
    </div>
  )
}
