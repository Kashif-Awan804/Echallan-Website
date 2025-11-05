function Steps() {
  const steps = [
    "Enter Challan Number",
    "Verify Details",
    "Pay Online",
    "Download Receipt",
  ]

  return (
    <section className="py-16 px-6 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold text-center mb-8">How It Works</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {steps.map((step, i) => (
          <div key={i} className="p-4 border rounded-lg">
            <span className="text-3xl font-bold">0{i + 1}</span>
            <p className="mt-2">{step}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Steps
