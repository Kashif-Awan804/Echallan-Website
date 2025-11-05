function Features() {
  const features = [
    {
      title: "Online Verification",
      text: "Check challan details instantly.",
    },
    {
      title: "Instant Payment",
      text: "Pay online via card or bank transfer.",
    },
    {
      title: "Govt. Approved",
      text: "Secure & safe payment process.",
    },
  ]

  return (
    <section className="py-16 px-6 grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
      {features.map((f) => (
        <div
          key={f.title}
          className="border rounded-lg p-6 shadow-sm text-center"
        >
          <h3 className="font-bold text-lg mb-2">{f.title}</h3>
          <p className="text-gray-600">{f.text}</p>
        </div>
      ))}
    </section>
  )
}

export default Features
