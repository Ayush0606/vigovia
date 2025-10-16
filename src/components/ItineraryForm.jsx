import React from 'react'

function DayEditor({ dayData, index, updateDay, removeDay }) {
  const updateField = (field, value) => {
    const newDay = { ...dayData, [field]: value }
    updateDay(index, newDay)
  }

  const updateActivityList = (period, i, val) => {
    const activities = { ...dayData.activities }
    activities[period][i] = val
    updateDay(index, { ...dayData, activities })
  }

  const addActivityTo = (period) => {
    const activities = { ...dayData.activities }
    activities[period] = [...activities[period], '']
    updateDay(index, { ...dayData, activities })
  }

  const removeActivityFrom = (period, i) => {
    const activities = { ...dayData.activities }
    activities[period] = activities[period].filter((_, idx) => idx !== i)
    updateDay(index, { ...dayData, activities })
  }

  return (
    <div className="border p-3 rounded mb-3">
      <div className="flex justify-between items-center mb-2">
        <strong>Day {dayData.day}</strong>
        <button onClick={() => removeDay(index)} className="text-sm text-red-500">Remove</button>
      </div>
      <input
        className="w-full border p-2 rounded mb-2"
        placeholder="Headline"
        value={dayData.headline}
        onChange={(e) => updateField('headline', e.target.value)}
      />
      <input
        type="date"
        className="w-full border p-2 rounded mb-2"
        value={dayData.date}
        onChange={(e) => updateField('date', e.target.value)}
      />

      <div className="mb-2">
        <div className="mb-1 font-medium">Transport / Transfers</div>
        <input className="w-full border p-2 rounded" value={dayData.transport || ''} onChange={(e) => updateField('transport', e.target.value)} />
      </div>

      <div className="mb-2">
        <div className="mb-1 font-medium">Location / Short title</div>
        <input className="w-full border p-2 rounded" placeholder="Eg: Gardens By The Bay" value={dayData.location || ''} onChange={(e) => updateField('location', e.target.value)} />
      </div>

      <div className="mb-2">
        <div className="mb-1 font-medium">Image (optional)</div>
        <input type="file" accept="image/*" onChange={(e) => {
          const file = e.target.files && e.target.files[0]
          if (file) {
            const url = URL.createObjectURL(file)
            updateField('image', url)
          }
        }} />
      </div>

      <div>
        <div className="mb-1 font-medium">Morning</div>
        {dayData.activities.morning.map((act, i) => (
          <div key={`m-${i}`} className="flex gap-2 mb-2">
            <input className="flex-1 border p-2 rounded" value={act} onChange={(e) => updateActivityList('morning', i, e.target.value)} />
            <button className="text-red-500" onClick={() => removeActivityFrom('morning', i)}>x</button>
          </div>
        ))}
        <button className="text-sm text-indigo-600" onClick={() => addActivityTo('morning')}>+ Add morning activity</button>
      </div>

      <div className="mt-3">
        <div className="mb-1 font-medium">Afternoon</div>
        {dayData.activities.afternoon.map((act, i) => (
          <div key={`a-${i}`} className="flex gap-2 mb-2">
            <input className="flex-1 border p-2 rounded" value={act} onChange={(e) => updateActivityList('afternoon', i, e.target.value)} />
            <button className="text-red-500" onClick={() => removeActivityFrom('afternoon', i)}>x</button>
          </div>
        ))}
        <button className="text-sm text-indigo-600" onClick={() => addActivityTo('afternoon')}>+ Add afternoon activity</button>
      </div>

      <div className="mt-3">
        <div className="mb-1 font-medium">Evening</div>
        {dayData.activities.evening.map((act, i) => (
          <div key={`e-${i}`} className="flex gap-2 mb-2">
            <input className="flex-1 border p-2 rounded" value={act} onChange={(e) => updateActivityList('evening', i, e.target.value)} />
            <button className="text-red-500" onClick={() => removeActivityFrom('evening', i)}>x</button>
          </div>
        ))}
        <button className="text-sm text-indigo-600" onClick={() => addActivityTo('evening')}>+ Add evening activity</button>
      </div>
    </div>
  )
}

export default function ItineraryForm({ data, setData }) {
  const updateRoot = (field, value) => setData(prev => ({ ...prev, [field]: value }))

  const updateDay = (index, newDay) => {
    setData(prev => ({
      ...prev,
      days: prev.days.map((d, i) => i === index ? newDay : d)
    }))
  }

  const addDay = () => {
    setData(prev => ({
      ...prev,
      days: [...prev.days, { day: prev.days.length + 1, date: '', headline: '', location: '', image: null, activities: { morning: [''], afternoon: [''], evening: [''] }, transport: '' }]
    }))
  }

  const removeDay = (index) => {
    setData(prev => ({
      ...prev,
      days: prev.days.filter((_, i) => i !== index).map((d, i) => ({ ...d, day: i + 1 }))
    }))
  }

  return (
    <div>
      <label className="block mb-2">
        <div className="text-sm font-medium mb-1">Title</div>
        <input className="w-full border p-2 rounded" value={data.title} onChange={(e) => updateRoot('title', e.target.value)} />
      </label>

      <div className="mb-3">
        <div className="text-sm font-medium mb-1">Upload logo (will appear on PDF)</div>
        <input type="file" accept="image/*" onChange={(e) => {
          const file = e.target.files && e.target.files[0]
          if (file) {
            const url = URL.createObjectURL(file)
            updateRoot('logo', url)
          }
        }} />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <label className="block mb-2">
          <div className="text-sm font-medium mb-1">Traveler(s)</div>
          <input type="number" min={1} className="w-full border p-2 rounded" value={data.travelers} onChange={(e) => updateRoot('travelers', e.target.value)} />
        </label>

        <label className="block mb-2">
          <div className="text-sm font-medium mb-1">Traveler name</div>
          <input className="w-full border p-2 rounded" value={data.name} onChange={(e) => updateRoot('name', e.target.value)} />
        </label>
      </div>

      <label className="block mb-2">
        <div className="text-sm font-medium mb-1">Destination / City</div>
        <input className="w-full border p-2 rounded" value={data.destination} onChange={(e) => updateRoot('destination', e.target.value)} />
      </label>

      <div className="flex gap-2">
        <div className="flex-1">
          <div className="text-sm font-medium mb-1">Start date</div>
          <input type="date" className="w-full border p-2 rounded" value={data.startDate} onChange={(e) => updateRoot('startDate', e.target.value)} />
        </div>
        <div className="flex-1">
          <div className="text-sm font-medium mb-1">End date</div>
          <input type="date" className="w-full border p-2 rounded" value={data.endDate} onChange={(e) => updateRoot('endDate', e.target.value)} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-2">
        <label>
          <div className="text-sm font-medium mb-1">Departure</div>
          <input className="w-full border p-2 rounded" value={data.departure} onChange={(e) => updateRoot('departure', e.target.value)} />
        </label>
        <label>
          <div className="text-sm font-medium mb-1">Arrival</div>
          <input className="w-full border p-2 rounded" value={data.arrival} onChange={(e) => updateRoot('arrival', e.target.value)} />
        </label>
      </div>

      <label className="block mb-2 mt-2">
        <div className="text-sm font-medium mb-1">Duration (days)</div>
        <input className="w-full border p-2 rounded" value={data.duration} onChange={(e) => updateRoot('duration', e.target.value)} />
      </label>

      <hr className="my-4" />

      <div>
        {data.days.map((d, i) => (
          <DayEditor key={i} index={i} dayData={d} updateDay={updateDay} removeDay={removeDay} />
        ))}

        <button className="mt-2 text-indigo-600" onClick={addDay}>+ Add day</button>
      </div>

      <hr className="my-4" />

      <div>
        <h3 className="font-semibold mb-2">Hotels</h3>
        {data.hotels.map((h, idx) => (
          <div key={idx} className="border p-2 rounded mb-2">
            <div className="grid grid-cols-2 gap-2">
              <input className="border p-2 rounded" placeholder="Hotel name" value={h.name} onChange={(e) => {
                const hotels = [...data.hotels]; hotels[idx].name = e.target.value; setData({ ...data, hotels })
              }} />
              <input type="date" className="border p-2 rounded" value={h.checkIn} onChange={(e) => { const hotels = [...data.hotels]; hotels[idx].checkIn = e.target.value; setData({ ...data, hotels }) }} />
            </div>
            <div className="grid grid-cols-2 gap-2 mt-2">
              <input type="date" className="border p-2 rounded" value={h.checkOut} onChange={(e) => { const hotels = [...data.hotels]; hotels[idx].checkOut = e.target.value; setData({ ...data, hotels }) }} />
              <input className="border p-2 rounded" placeholder="Nights" value={h.nights} onChange={(e) => { const hotels = [...data.hotels]; hotels[idx].nights = e.target.value; setData({ ...data, hotels }) }} />
            </div>
            <input className="border p-2 rounded mt-2" placeholder="City" value={h.city} onChange={(e) => { const hotels = [...data.hotels]; hotels[idx].city = e.target.value; setData({ ...data, hotels }) }} />
          </div>
        ))}
        <button className="text-indigo-600" onClick={() => setData({ ...data, hotels: [...data.hotels, { name: '', checkIn: '', checkOut: '', nights: '', city: '' }] })}>+ Add hotel</button>
      </div>

      <hr className="my-4" />

      <div>
        <h3 className="font-semibold mb-2">Activities</h3>
        {data.activities.map((a, idx) => (
          <div key={idx} className="border p-2 rounded mb-2">
            <div className="grid grid-cols-2 gap-2">
              <input className="border p-2 rounded" placeholder="City" value={a.city} onChange={(e) => { const arr = [...data.activities]; arr[idx].city = e.target.value; setData({ ...data, activities: arr }) }} />
              <input className="border p-2 rounded" placeholder="Activity" value={a.activity} onChange={(e) => { const arr = [...data.activities]; arr[idx].activity = e.target.value; setData({ ...data, activities: arr }) }} />
            </div>
            <div className="grid grid-cols-2 gap-2 mt-2">
              <input className="border p-2 rounded bg-gray-50" value={a.type || 'Sightseeing'} readOnly />
              <input className="border p-2 rounded bg-gray-50" value={a.timeRequired || '2-3 Hours'} readOnly />
            </div>
            <div className="flex justify-end mt-2">
              <button className="text-red-500" onClick={() => { const arr = data.activities.filter((_, i) => i !== idx); setData({ ...data, activities: arr }) }}>Remove</button>
            </div>
          </div>
        ))}
        <button className="text-indigo-600" onClick={() => setData({ ...data, activities: [...data.activities, { city: '', activity: '', type: 'Sightseeing', timeRequired: '2-3 Hours' }] })}>+ Add activity</button>
      </div>

      <hr className="my-4" />

      <div>
        <h3 className="font-semibold mb-2">Flights</h3>
        {data.flights.map((f, idx) => (
          <div key={idx} className="border p-2 rounded mb-2">
            <div className="grid grid-cols-3 gap-2">
              <input className="border p-2 rounded" placeholder="Date" type="date" value={f.date} onChange={(e) => { const arr = [...data.flights]; arr[idx].date = e.target.value; setData({ ...data, flights: arr }) }} />
              <input className="border p-2 rounded" placeholder="Airline" value={f.airline} onChange={(e) => { const arr = [...data.flights]; arr[idx].airline = e.target.value; setData({ ...data, flights: arr }) }} />
              <input className="border p-2 rounded" placeholder="Flight #" value={f.flightNumber} onChange={(e) => { const arr = [...data.flights]; arr[idx].flightNumber = e.target.value; setData({ ...data, flights: arr }) }} />
            </div>

            <div className="grid grid-cols-2 gap-2 mt-2">
              <input className="border p-2 rounded" placeholder="From (e.g. DEL)" value={f.from} onChange={(e) => { const arr = [...data.flights]; arr[idx].from = e.target.value; setData({ ...data, flights: arr }) }} />
              <input className="border p-2 rounded" placeholder="To (e.g. SIN)" value={f.to} onChange={(e) => { const arr = [...data.flights]; arr[idx].to = e.target.value; setData({ ...data, flights: arr }) }} />
            </div>

            <div className="grid grid-cols-2 gap-2 mt-2">
              <select className="border p-2 rounded" value={f.travelClass} onChange={(e) => { const arr = [...data.flights]; arr[idx].travelClass = e.target.value; setData({ ...data, flights: arr }) }}>
                <option>Economy</option>
                <option>Premium Economy</option>
                <option>Business</option>
                <option>First</option>
              </select>

              <input className="border p-2 rounded" placeholder="Baggage (e.g. 20kg)" value={f.baggage} onChange={(e) => { const arr = [...data.flights]; arr[idx].baggage = e.target.value; setData({ ...data, flights: arr }) }} />
            </div>

            <div className="flex justify-end mt-2">
              <button className="text-red-500" onClick={() => { const arr = data.flights.filter((_, i) => i !== idx); setData({ ...data, flights: arr }) }}>Remove</button>
            </div>
          </div>
        ))}
        <button className="text-indigo-600" onClick={() => setData({ ...data, flights: [...data.flights, { date: '', airline: '', flightNumber: '', from: '', to: '', travelClass: 'Economy', baggage: '20kg' }] })}>+ Add flight</button>
      </div>

      <hr className="my-4" />

      <div>
        <h3 className="font-semibold mb-2">Pricing</h3>
        <div className="grid grid-cols-2 gap-2 mb-2">
          <input className="border p-2 rounded" placeholder="Total Amount (e.g. 900000)" value={data.totalAmount} onChange={(e) => updateRoot('totalAmount', e.target.value)} />
          <select className="border p-2 rounded" value={data.tcsCollected} onChange={(e) => updateRoot('tcsCollected', e.target.value)}>
            <option value="">TCS</option>
            <option value="Not Collected">Not Collected</option>
            <option value="Collected">Collected</option>
          </select>
        </div>
      </div>

        <div className="mt-4">
          <h3 className="font-semibold mb-2">Visa Details</h3>
          <div className="grid grid-cols-3 gap-2 mb-2">
            <input className="border p-2 rounded" placeholder="Visa Type" value={data.visa?.type} onChange={(e) => updateRoot('visa', { ...data.visa, type: e.target.value })} />
            <input className="border p-2 rounded" placeholder="Validity" value={data.visa?.validity} onChange={(e) => updateRoot('visa', { ...data.visa, validity: e.target.value })} />
            <input type="date" className="border p-2 rounded" placeholder="Processing Date" value={data.visa?.processingDate} onChange={(e) => updateRoot('visa', { ...data.visa, processingDate: e.target.value })} />
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-2">Payment plan</h3>
        {data.paymentPlan.map((p, idx) => (
          <div key={idx} className="grid grid-cols-3 gap-2 mb-2">
            <input className="border p-2 rounded" placeholder="Installment #" value={p.installment} onChange={(e) => { const arr = [...data.paymentPlan]; arr[idx].installment = e.target.value; setData({ ...data, paymentPlan: arr }) }} />
            <input className="border p-2 rounded" placeholder="Amount" value={p.amount} onChange={(e) => { const arr = [...data.paymentPlan]; arr[idx].amount = e.target.value; setData({ ...data, paymentPlan: arr }) }} />
            <input type="date" className="border p-2 rounded" value={p.dueDate} onChange={(e) => { const arr = [...data.paymentPlan]; arr[idx].dueDate = e.target.value; setData({ ...data, paymentPlan: arr }) }} />
          </div>
        ))}
        <button className="text-indigo-600" onClick={() => setData({ ...data, paymentPlan: [...data.paymentPlan, { installment: data.paymentPlan.length + 1, amount: '', dueDate: '' }] })}>+ Add installment</button>
      </div>

      <hr className="my-4" />

      <div>
        <h3 className="font-semibold">Inclusions</h3>
        <textarea className="w-full border p-2 rounded" value={data.inclusions} onChange={(e) => updateRoot('inclusions', e.target.value)} />
      </div>

      <div className="mt-2">
        <h3 className="font-semibold">Exclusions</h3>
        <textarea className="w-full border p-2 rounded" value={data.exclusions} onChange={(e) => updateRoot('exclusions', e.target.value)} />
      </div>
    </div>
  )
}
