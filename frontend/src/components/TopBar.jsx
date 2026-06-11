import {
  Mail,
  MapPin,
  LogIn,
  GraduationCap,
  BookOpen,
  Users,
  ClipboardList,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import { BriefcaseBusiness } from "lucide-react";

export default function TopBar() {
  return (
    <div className="w-full border-b border-white/10 bg-[#0B3B8C] text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">

        {/* LEFT SIDE */}
        <div className="flex items-center gap-6 text-sm font-semibold">

          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=info@giu.edu.so"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 transition hover:text-cyan-300"
          >
            <Mail size={15} />
            info@giu.edu.so
          </a>

          <a
            href="https://maps.google.com/?q=balad xawo+Somalia"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-white/90 transition hover:text-cyan-300"
          >
            <MapPin size={15} />
            Balad-Hawo, Somalia
          </a>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-6 text-sm font-bold">

          <Link
            to="/student-life"
            className="flex items-center gap-2 transition hover:text-cyan-300"
          >
            <Users size={15} />
            Student Life
          </Link>

         <Link
  to="/careers"
  className="transition hover:text-cyan-300"
>
  Careers
</Link>
          <Link
            to="/alumni"
            className="flex items-center gap-2 transition hover:text-cyan-300"
          >
            <GraduationCap size={15} />
            Alumni
          </Link>
          <Link
  to="/quality-assurance"
  className="flex items-center gap-2 transition hover:text-cyan-300"
>
  <ShieldCheck size={15} />
  Quality Assurance
</Link>

          <Link
            to="/admin/login"
            className="flex items-center gap-2 transition hover:text-cyan-300"
          >
            <LogIn size={15} />
            Login
          </Link>

        </div>
      </div>
    </div>
  );
}