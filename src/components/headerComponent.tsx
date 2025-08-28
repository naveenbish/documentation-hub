'use client'
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { ModeToggle } from "./darkModeComponent";

const NavItem = ['Home', 'Nav1', 'Nave2'];

export default function HeaderComponent() {
  return (
    <section className="container sticky top-10 m-auto p-4 dark:bg-green-800/40 bg-blue-300/40 rounded-full backdrop-blur-3xl">
      <div className="flex justify-between items-center px-10">
        {/* logo */}
        <div className="text-2xl font-bold">Documentation Hub</div>
        {/* navigation Buttons */}
        <div className="flex gap-4 text-xl font-semibold">
          {NavItem.map((item, index) => (
            <div key={index} className="cursor-pointer hover:underline">{item}</div>
          ))}
        </div>
        <div className="flex gap-4">
          <Button className="cursor-pointer dark:bg-green-500 bg-blue-500 dark:hover:bg-green-700 hover:bg-blue-700 text-black dark:text-white text-xl font-semibold" onClick={() => toast("Login Successfull!")}>Login</Button>
          <ModeToggle />
        </div>
      </div>
    </section>
  )
}
