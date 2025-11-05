import { Button } from "@/components/ui/button"

 function Navbar() {
  return (
    <header className="flex justify-between items-center py-4 px-6 border-b">
      <h1 className="text-xl font-bold">e-Challan</h1>

      <nav className="flex gap-4">
        <a href="#">Verify</a>
        <a href="#">Pay</a>
        <a href="#">Contact</a>
      </nav>

      <Button>Pay Now</Button>
    </header>
  )
}

export default Navbar

