import AppointmentForm from "@/components/AppointmentForm";
import Header from "@/components/Header";
import Image from "next/image";

export default function Home() {
  return (
    <div className=" min-h-screen bg-zinc-50 font-sans">
      <Header />
      <AppointmentForm />
    </div>
  );
}
