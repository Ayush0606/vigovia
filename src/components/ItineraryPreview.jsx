import React from 'react'

function DayBlock({ d }) {
  const activities = d.activities || { morning: [], afternoon: [], evening: [] }
  return (
    <div className="day-row mb-6">
      <div className="day-pill">Day {d.day}</div>

      <div className="day-content flex gap-6">
        <div className="left-col w-48 text-center">
          <div className="image-wrap mx-auto mb-2">
            {d.image ? (
              <img src={d.image} alt={`day-${d.day}`} className="rounded-full day-image" />
            ) : (
              <div className="rounded-full day-image bg-gray-200" />
            )}
          </div>
          <div className="date-text font-semibold">{d.date || ''}</div>
          <div className="location-text text-sm text-gray-600">{d.location || d.headline || ''}</div>
        </div>

        <div className="middle-col flex items-start">
          <div className="timeline">
            <div className="timeline-line" />
            <div className="timeline-point top" />
            <div className="timeline-point middle" />
            <div className="timeline-point bottom" />
          </div>
        </div>

        <div className="right-col flex-1">
          <div className="grid grid-cols-3 gap-6">
            <div>
              <div className="font-semibold mb-2">Morning</div>
              <ul className="text-sm list-disc ml-5">
                {activities.morning.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
            </div>
            <div>
              <div className="font-semibold mb-2">Afternoon</div>
              <ul className="text-sm list-disc ml-5">
                {activities.afternoon.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
            </div>
            <div>
              <div className="font-semibold mb-2">Evening</div>
              <ul className="text-sm list-disc ml-5">
                {activities.evening.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function PageFooter({ logo }) {
  return (
    <div className="page-footer mt-6 border-2 border-gray-200 rounded p-3 text-xs">
      <div className="flex items-center justify-between gap-4">
        <div className="flex-1">
          <div className="font-semibold">Vigovia Tech Pvt. Ltd</div>
          <div>Registered Office: Hd-109 Cinnabar Hills, Links Business Park, Karnataka, India.</div>
        </div>

        <div className="flex-1 text-center">
          <div>Phone: +91-9504061112</div>
          <div>Email ID: Utkarsh@Vigovia.Com</div>
          <div>CIN: U79110KA2024PTC191890</div>
        </div>

        <div className="flex-1 text-right">
          <div className="text-indigo-700 font-bold">vigovia</div>
        </div>
      </div>
    </div>
  )
}

function HotelBookings({ hotels }) {
  const rows = Array.isArray(hotels) && hotels.length ? hotels : new Array(5).fill({ city: 'Singapore', checkIn: '24/02/2024', checkOut: '24/02/2024', nights: 2, name: 'Super Townhouse Oak Vashi Formerly Blue Diamond' })
  return (
    <section className="mt-6">
      <h3 className="font-semibold text-xl text-purple-700">Hotel Bookings</h3>
      <div className="overflow-x-auto mt-3">
        <div className="grid grid-cols-5 gap-3">
          <div className="bg-purple-100 rounded-tl-2xl p-4">City</div>
          <div className="bg-purple-100 p-4">Check In</div>
          <div className="bg-purple-100 p-4">Check Out</div>
          <div className="bg-purple-100 p-4">Nights</div>
          <div className="bg-purple-100 rounded-tr-2xl p-4">Hotel Name</div>
        </div>

        <div className="grid grid-cols-5 gap-3 mt-2">
          {rows.map((r, i) => (
            <React.Fragment key={i}>
              <div className="bg-white p-4 text-sm">{r.city}</div>
              <div className="bg-white p-4 text-sm">{r.checkIn}</div>
              <div className="bg-white p-4 text-sm">{r.checkOut}</div>
              <div className="bg-white p-4 text-sm">{r.nights}</div>
              <div className="bg-white p-4 text-sm">{r.name}</div>
            </React.Fragment>
          ))}
        </div>

        <ol className="text-xs text-gray-700 mt-3">
          <li>1. All Hotels Are Tentative And Can Be Replaced With Similar.</li>
          <li>2. Breakfast Included For All Hotel Stays.</li>
          <li>3. All Hotels Will Be 4* And Above Category</li>
          <li>4. A maximum occupancy of 2 people/room is allowed in most hotels.</li>
        </ol>
      </div>
    </section>
  )
}

function ImportantNotes({ notes }) {
  const rows = Array.isArray(notes) && notes.length ? notes : [
    { point: 'Airlines Standard Policy', details: 'In Case Of Visa Rejection, Visa Fees Or Any Other Non Cancellable Component Cannot Be Reimbursed At Any Cost.' },
    { point: 'Flight/Hotel Cancellation', details: 'In Case Of Visa Rejection, Visa Fees Or Any Other Non Cancellable Component Cannot Be Reimbursed At Any Cost.' },
    { point: 'Trip Insurance', details: 'In Case Of Visa Rejection, Visa Fees Or Any Other Non Cancellable Component Cannot Be Reimbursed At Any Cost.' },
    { point: 'Hotel Check-In & Check Out', details: 'In Case Of Visa Rejection, Visa Fees Or Any Other Non Cancellable Component Cannot Be Reimbursed At Any Cost.' },
    { point: 'Visa Rejection', details: 'In Case Of Visa Rejection, Visa Fees Or Any Other Non Cancellable Component Cannot Be Reimbursed At Any Cost.' }
  ]

  return (
    <section className="mt-6">
      <h3 className="font-semibold text-xl text-purple-700">Important Notes</h3>
      <div className="mt-3 grid grid-cols-2 gap-4 items-start">
        <div className="bg-purple-100 rounded-l-2xl p-4">
          <div className="space-y-6">
            {rows.map((r, i) => (
              <div key={i} className="text-sm py-4">{r.point}</div>
            ))}
          </div>
        </div>

        <div className="bg-purple-50 rounded-r-2xl p-6 text-sm">
          <div className="space-y-4">
            {rows.map((r, i) => (
              <div key={i}>{r.details}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ScopeOfService({ scope }) {
  const items = Array.isArray(scope?.items) && scope.items.length ? scope.items : [
    'Flight Tickets And Hotel Vouchers',
    'Web Check-In',
    'Support',
    'Cancellation Support',
    'Trip Support'
  ]
  const details = scope?.details || 'Delivered 3 Days Post Full Payment\nBoarding Pass Delivery Via Email/WhatsApp\nChat Support – Response Time: 4 Hours\nCancellation Support: Provided\nTrip Support Response Time: 5 Minutes'

  return (
    <section className="mt-6">
      <h3 className="font-semibold text-xl text-purple-700">Scope Of Service</h3>
      <div className="mt-3 grid grid-cols-2 gap-6 items-start">
        <div className="bg-purple-100 rounded-l-2xl p-4">
          <div className="space-y-4">
            {items.map((it, i) => (
              <div key={i} className="text-sm py-3">{it}</div>
            ))}
          </div>
        </div>

        <div className="bg-purple-50 rounded-r-2xl p-6 text-sm">
          {details.split('\n').map((line, idx) => (
            <div key={idx} className="py-2">{line}</div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ActivityTable({ data }) {
  // Prefer a top-level activities array, otherwise aggregate from days
  let rows = []
  if (Array.isArray(data?.activities) && data.activities.length) {
    // enforce type and time defaults per spec
    rows = data.activities.map(a => ({
      city: a.city || '-',
      activity: a.activity || a.name || '-',
      type: 'Sightseeing',
      time: '2-3 Hours'
    }))
  } else if (Array.isArray(data?.days) && data.days.length) {
    data.days.forEach(d => {
      const city = d.location || d.headline || '-'
      const activities = d.activities || {}
      ;['morning', 'afternoon', 'evening'].forEach(period => {
        (activities[period] || []).forEach(act => {
          if (!act) return
          rows.push({ city, activity: act, type: 'Sightseeing', time: '2-3 Hours' })
        })
      })
    })
  }

  if (!rows.length) {
    // placeholder rows to match styling in attachment; use Sightseeing and 2-3 Hours
    rows = new Array(6).fill(0).map(() => ({ city: 'Rio De Janeiro', activity: 'Sydney Harbour Cruise & Taronga Zoo', type: 'Sightseeing', time: '2-3 Hours' }))
  }

  return (
    <section className="mt-6">
      <h3 className="font-semibold text-xl text-purple-700">Activity Table</h3>
      <div className="mt-3 overflow-x-auto">
        <div className="grid grid-cols-12 gap-2 items-stretch text-sm">
          <div className="col-span-3 bg-purple-100 p-3 font-semibold rounded-l-2xl">City</div>
          <div className="col-span-6 bg-purple-100 p-3 font-semibold">Activity</div>
          <div className="col-span-2 bg-purple-100 p-3 font-semibold">Type</div>
          <div className="col-span-1 bg-purple-100 p-3 font-semibold rounded-r-2xl">Time Required</div>
        </div>

        <div className="grid grid-cols-12 gap-2 items-stretch text-sm mt-2">
          {rows.map((r, i) => (
            <React.Fragment key={i}>
              <div className="col-span-3 bg-white p-3">{r.city}</div>
              <div className="col-span-6 bg-white p-3">{r.activity}</div>
              <div className="col-span-2 bg-white p-3">{r.type}</div>
              <div className="col-span-1 bg-white p-3">{r.time}</div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  )
}

function PaymentSummary({ data }) {
  const paymentPlan = Array.isArray(data?.paymentPlan) ? data.paymentPlan : []
  // Try explicit totalAmount first, otherwise sum payment plan amounts
  const parseAmount = (val) => {
    if (val == null || val === '') return 0
    if (typeof val === 'number') return val
    // remove non-digits except dot
    const cleaned = String(val).replace(/[^0-9.]/g, '')
    return Number(cleaned) || 0
  }

  const totalFromPlan = paymentPlan.reduce((s, p) => s + parseAmount(p.amount), 0)
  const total = parseAmount(data?.totalAmount) || totalFromPlan || null

  const formatINR = (n) => {
    if (n == null) return '₹ xxxxx'
    return n.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })
  }

  const travelers = data?.travelers || '-' 
  const tcsStatus = data?.tcsCollected ? data.tcsCollected : 'Not Collected'

  return (
    <section className="mt-4">
      <h3 className="font-semibold text-xl text-purple-700">Payment Plan</h3>

      <div className="mt-3 grid grid-cols-1 gap-3">
        <div className="flex items-center justify-between border rounded-2xl p-3 bg-purple-50">
          <div className="flex items-center gap-3">
            <div className="w-12 h-8 bg-purple-200 rounded-l-full flex items-center justify-center"> </div>
            <div className="text-sm font-semibold">Total Amount</div>
          </div>
          <div className="text-right">
            <div className="text-lg font-bold">{formatINR(total)}</div>
            <div className="text-xs text-gray-600">For {travelers} Pax (Inclusive Of GST)</div>
          </div>
        </div>

        <div className="flex items-center justify-between border rounded-2xl p-3 bg-purple-50">
          <div className="flex items-center gap-3">
            <div className="w-12 h-8 bg-purple-200 rounded-l-full flex items-center justify-center"> </div>
            <div className="text-sm font-semibold">TCS</div>
          </div>
          <div className="text-right text-sm text-gray-700">{tcsStatus}</div>
        </div>
      </div>
    </section>
  )
}

function InstallmentTable({ paymentPlan }) {
  const rows = Array.isArray(paymentPlan) && paymentPlan.length ? paymentPlan : [
    { installment: 'Installment 1', amount: '₹3,50,000', due: 'Initial Payment' },
    { installment: 'Installment 2', amount: '₹4,00,000', due: 'Post Visa Approval' },
    { installment: 'Installment 3', amount: 'Remaining', due: '20 Days Before Departure' }
  ]

  return (
    <section className="mt-4">
      <div className="overflow-x-auto">
        <div className="grid grid-cols-12 gap-2 items-stretch text-sm">
          <div className="col-span-4 bg-purple-700 text-white p-3 rounded-tl-2xl font-semibold">Installment</div>
          <div className="col-span-4 bg-purple-700 text-white p-3 font-semibold">Amount</div>
          <div className="col-span-4 bg-purple-700 text-white p-3 rounded-tr-2xl font-semibold">Due Date</div>
        </div>

        <div className="grid grid-cols-12 gap-2 items-stretch text-sm mt-2">
          {rows.map((r, i) => (
            <React.Fragment key={i}>
              <div className="col-span-4 bg-white p-4">{r.installment || `Installment ${i+1}`}</div>
              <div className="col-span-4 bg-white p-4">{r.amount || '-'}</div>
              <div className="col-span-4 bg-white p-4">{r.due || '-'}</div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  )
}

function VisaDetails({ visa }) {
  if (!visa) return null
  return (
    <section className="mt-6 border rounded-lg p-3">
      <h3 className="font-semibold text-lg text-purple-700">Visa Details</h3>
      <div className="mt-3 grid grid-cols-3 gap-4 text-sm items-center">
        <div className="p-2">
          <div className="text-xs text-gray-600">Visa Type :</div>
          <div className="font-medium">{visa.type || '-'}</div>
        </div>
        <div className="p-2">
          <div className="text-xs text-gray-600">Validity :</div>
          <div className="font-medium">{visa.validity || '-'}</div>
        </div>
        <div className="p-2">
          <div className="text-xs text-gray-600">Processing Date :</div>
          <div className="font-medium">{visa.processingDate || '-'}</div>
        </div>
      </div>
    </section>
  )
}

function CallToAction() {
  return (
    <section className="mt-6 text-center">
      <div className="text-2xl font-extrabold text-purple-700">PLAN.PACK.GO!</div>
      <div className="mt-4">
        <div className="inline-block bg-purple-700 text-white px-8 py-2 rounded-full">Book Now</div>
      </div>
    </section>
  )
}

export default function ItineraryPreview({ data }) {
  const days = Array.isArray(data?.days) ? data.days : []
  const hotels = Array.isArray(data?.hotels) ? data.hotels : []
  const paymentPlan = Array.isArray(data?.paymentPlan) ? data.paymentPlan : []

  const totalNights = hotels.length
    ? hotels.reduce((s, h) => s + (Number(h.nights) || 0), 0)
    : Number(data?.duration)
      ? Math.max(Number(data.duration) - 1, 0)
      : ''

  const daysText = data?.duration || (days ? days.length : '')

  const chunkSize = 3
  const pages = []
  for (let i = 0; i < days.length; i += chunkSize) pages.push(days.slice(i, i + chunkSize))

  if (pages.length === 0) {
    return (
      <div className="itinerary-card border bg-white p-6">No days added</div>
    )
  }

  return (
    <div className="itinerary-pdf">
      {pages.map((pageDays, pageIndex) => (
        <div key={pageIndex} className="itinerary-card border bg-white pdf-page mb-6">
          <div className="header-top bg-white flex items-center justify-center py-4">
            <div className="text-2xl font-bold text-indigo-700">vigovia</div>
          </div>

          {pageIndex === 0 && (
            <>
              <div className="banner mt-3 mb-6 rounded-xl text-center text-white py-8 px-6">
                <div className="banner-greeting text-lg opacity-90">Hi, {data?.name || 'Traveler'}!</div>
                <div className="banner-title text-3xl font-extrabold mt-2">{data?.destination || data?.title || ''}</div>
                <div className="banner-subtitle text-sm mt-2">{daysText} Days {totalNights ? `${totalNights} Nights` : ''}</div>
                <div className="icons-row flex justify-center gap-4 mt-4 text-xl">
                  <span title="Flights">✈️</span>
                  <span title="Hotels">🏨</span>
                  <span title="Sightseeing">🗺️</span>
                  <span title="Transport">🚗</span>
                  <span title="Meals">🍽️</span>
                </div>
              </div>

              <div className="trip-summary border-2 border-purple-600 rounded-2xl p-3 mb-6">
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 items-center text-sm">
                  <div className="flex flex-col">
                    <div className="text-xs font-semibold text-gray-700">Departure From :</div>
                    <div className="text-sm font-medium text-gray-900">{data?.departure || '-'}</div>
                  </div>

                  <div className="flex flex-col">
                    <div className="text-xs font-semibold text-gray-700">Departure :</div>
                    <div className="text-sm font-medium text-gray-900">{data?.startDate || '-'}</div>
                  </div>

                  <div className="flex flex-col">
                    <div className="text-xs font-semibold text-gray-700">Arrival :</div>
                    <div className="text-sm font-medium text-gray-900">{data?.endDate || '-'}</div>
                  </div>

                  <div className="flex flex-col">
                    <div className="text-xs font-semibold text-gray-700">Destination :</div>
                    <div className="text-sm font-medium text-gray-900">{data?.destination || '-'}</div>
                  </div>

                  <div className="flex flex-col">
                    <div className="text-xs font-semibold text-gray-700">No. Of Travellers :</div>
                    <div className="text-sm font-medium text-gray-900">{data?.travelers || '-'}</div>
                  </div>
                </div>
              </div>
            </>
          )}

          <section>
            {pageDays.map((d, i) => (
              <div key={i} className="day-block">
                <DayBlock d={d} />
              </div>
            ))}
          </section>

          {pageIndex === pages.length - 1 && (
            <>
              {/* Flight summary placed after days on the last page */}
              <section className="mt-4">
                <h3 className="font-semibold text-xl text-purple-700">Flight Summary</h3>
                <div className="space-y-3 mt-3">
                  {(Array.isArray(data?.flights) && data.flights.length > 0) ? (
                    data.flights.map((f, idx) => (
                      <div key={idx} className="border rounded-lg p-3 flex items-center gap-4">
                        <div className="w-40 text-sm font-medium">{f.date || f.day || 'Date'}</div>
                        <div className="flex-1 font-semibold">{f.airline || 'Airline'} ({f.flightNumber || f.code || 'XX-000'}) From {f.from || f.departure || 'DEL'} To {f.to || f.arrival || 'SIN'}.</div>
                      </div>
                    ))
                  ) : (
                    // placeholder layout matching the attachment for visual structure
                    <>
                      <div className="border rounded-lg p-3 flex items-center gap-4">
                        <div className="w-40 text-sm font-medium">Thu 10 Jan'24</div>
                        <div className="flex-1 font-semibold">Fly Air India (AX-123) From Delhi (DEL) To Singapore (SIN).</div>
                      </div>
                      <div className="border rounded-lg p-3 flex items-center gap-4">
                        <div className="w-40 text-sm font-medium">Thu 10 Jan'24</div>
                        <div className="flex-1 font-semibold">Fly Air India (AX-123) From Delhi (DEL) To Singapore (SIN).</div>
                      </div>
                      <div className="border rounded-lg p-3 flex items-center gap-4">
                        <div className="w-40 text-sm font-medium">Thu 10 Jan'24</div>
                        <div className="flex-1 font-semibold">Fly Air India (AX-123) From Delhi (DEL) To Singapore (SIN).</div>
                      </div>
                      <div className="border rounded-lg p-3 flex items-center gap-4">
                        <div className="w-40 text-sm font-medium">Thu 10 Jan'24</div>
                        <div className="flex-1 font-semibold">Fly Air India (AX-123) From Delhi (DEL) To Singapore (SIN).</div>
                      </div>
                      <div className="text-xs text-gray-600 mt-2">Note: All Flights Include Meals, Seat Choice (Excluding XL), And 20kg/25Kg Checked Baggage.</div>
                    </>
                  )}
                </div>
              </section>
              <HotelBookings hotels={hotels} />

              {/* Important notes shown after hotel bookings */}
              <ImportantNotes notes={data?.notes} />

              {/* Scope of service (from attachments) */}
              <ScopeOfService scope={data?.scope} />
              {/* Activity table showing city, activity, type and time required */}
              <ActivityTable data={data} />
              {/* Terms and Conditions link block */}
              <section className="mt-4">
                <h3 className="font-semibold text-lg text-gray-800">Terms and <span className="text-purple-700">Conditions</span></h3>
                <div className="mt-2 text-sm text-blue-600">View all terms and conditions</div>
              </section>

              <InstallmentTable paymentPlan={paymentPlan} />
              <VisaDetails visa={data?.visa} />
              <PaymentSummary data={data} />
              <section className="mt-4">
                <h3 className="font-semibold">Payment plan</h3>
                {paymentPlan.map((p, i) => (
                  <div key={i} className="text-sm text-gray-700">Installment {p.installment}: {p.amount} — Due: {p.dueDate}</div>
                ))}
              </section>

              <section className="mt-4 grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold">Inclusions</h4>
                  <div className="text-sm text-gray-700">{data?.inclusions}</div>
                </div>
                <div>
                  <h4 className="font-semibold">Exclusions</h4>
                  <div className="text-sm text-gray-700">{data?.exclusions}</div>
                </div>
              </section>
            </>
          )}

          {/* Footer present at the end of every page */}
          {pageIndex === pages.length - 1 && <CallToAction />}
          <PageFooter logo={data?.logo} />
        </div>
      ))}
    </div>
  )
}
