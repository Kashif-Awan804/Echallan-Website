import { Button } from "@/components/ui/button"

function Hero() {
  return (
    <section className="text-center py-24 px-6">
      <h1 className="text-4xl font-bold mb-4">
        Pay Your <span className="text-blue-600">E-Challan</span> Easily
      </h1>

      <p className="text-gray-600 max-w-xl mx-auto mb-6">
        Enter your vehicle or CNIC to find & pay your e-challan instantly.
      </p>

      <div className="flex gap-2 justify-center">
        <input
          placeholder="Enter Challan Number"
          className="border rounded-md px-3 py-2 w-64"
        />
        <Button>Search</Button>
      </div>
    </section>
  )
}

export default Hero
