import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Bell,
  BookOpen,
  CalendarDays,
  FileText,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  Newspaper,
  Search,
  Settings,
  Users,
  X,
  Home,
  Image as ImageIcon,
  MessageSquareQuote,
  BriefcaseBusiness,
  ClipboardList,
  Award,
} from "lucide-react";
import api from "../../services/api";
import logo from "../../assets/giu-logo.png";
import { Mail } from "lucide-react";
import { TicketCheck } from "lucide-react";
import { Building2 } from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/admin/dashboard" },

  { name: "Applicants", icon: FileText, path: "/admin/applicants" },

  { name: "Programs", icon: BookOpen, path: "/admin/programs" },
  {
  name: "Faculties",
  path: "/admin/faculties",
  icon: Building2,
},

  { name: "Students", icon: GraduationCap, path: "/admin/students" },

  { name: "News", icon: Newspaper, path: "/admin/news" },

  { name: "Events", icon: CalendarDays, path: "/admin/events" },

  { name: "Staff", icon: Users, path: "/admin/staff" },

  { name: "Alumni", icon: GraduationCap, path: "/admin/alumni" },
  
  {
  name: "Messages",
  icon: Mail,
  path: "/admin/messages",
  
},


  {
  name: "Event Registrations",
  icon: TicketCheck,
  path: "/admin/event-registrations",
},

{
  name: "Gallery",
  icon: ImageIcon,
  path: "/admin/gallery",
},
  
  { name: "Home Sliders", icon: ImageIcon, path: "/admin/home-sliders" },
  {
  name: "Testimonials",
  icon: MessageSquareQuote,
  path: "/admin/testimonials",
},
  {
  name: "Home Settings",icon: Home, path: "/admin/home-settings"
  
},
{
  name: "Research",
  icon: BookOpen,
  path: "/admin/research"
},
{ name: "Settings", icon: Settings, path: "/admin/settings" },
{ name: "Student Life", icon: Users, path: "/admin/student-life" },
{ name: "Careers", icon: BriefcaseBusiness, path: "/admin/careers" },
{
  name: "Career Applications",
  icon: ClipboardList,
  path: "/admin/career-applications",
},
{
  name: "Quality Assurance",
  icon: Award,
  path: "/admin/quality-assurance",
}


];

export default function AdminLayout({ title, subtitle, children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const logout = async () => {
    try {
      await api.get("/admin/logout.php", {
        withCredentials: true,
      });
    } catch (err) {
      console.log(err);
    }

    localStorage.removeItem("giu_admin");
    window.location.href = "/admin/login";
  };

  return (
    <section className="min-h-screen bg-slate-100 text-slate-900">
      {sidebarOpen && (
        <div
          onClick={() => {
  if (window.innerWidth < 1024) {
    setSidebarOpen(false);
  }
}}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

     <aside
  className={`fixed left-0 top-0 z-50 h-screen w-80 overflow-y-auto border-r border-white/10 bg-gradient-to-b from-[#065F46] via-[#0CACEF] to-[#032B44] p-5 text-white shadow-[0_25px_80px_rgba(0,0,0,0.35)] transition-all duration-300 lg:translate-x-0 ${
    sidebarOpen ? "translate-x-0" : "-translate-x-full"
  }`}
>
        <div className="flex items-center justify-between">
          <Link to="/admin/dashboard" className="flex items-center gap-3">
            <img
              src={logo}
              alt="GIU"
             className="h-16 w-16 rounded-2xl bg-white/95 p-2 shadow-lg ring-2 ring-white/20 backdrop-blur"
            />

            <div>
              <h2 className="font-black">GIU Admin</h2>
              <p className="text-xs text-white/70">Control Panel</p>
            </div>
          </Link>

          <button onClick={() => setSidebarOpen(false)} className="lg:hidden">
            <X />
          </button>
        </div>

        <nav className="mt-10 space-y-3">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex w-full items-center gap-3 rounded-2xl px-5 py-4 text-left font-bold transition ${
                    isActive
                      ? "bg-white text-[#065F46] shadow-xl"
                      : "text-white/85 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                <Icon size={20} />
                {item.name}
              </NavLink>
            );
          })}
        </nav>

        <button
          onClick={logout}
         className="mt-8 flex items-center justify-center gap-2 rounded-2xl bg-white/10 px-5 py-4 font-black text-white backdrop-blur transition hover:bg-white hover:text-[#065F46]"
        >
          <LogOut size={18} />
          Logout
        </button>
      </aside>

      <main className="min-h-screen transition-all duration-300 lg:ml-80">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 px-5 py-5 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="rounded-xl bg-slate-100 p-3 lg:hidden"
              >
                <Menu />
              </button>

              <div>
                <h1 className="text-2xl font-black text-[#065F46]">
                  {title}
                </h1>

                <p className="text-sm font-semibold text-slate-500">
                  {subtitle}
                </p>
              </div>
            </div>

            <div className="hidden items-center gap-4 md:flex">
              <div className="flex items-center gap-3 rounded-full bg-slate-100 px-5 py-3">
                <Search size={18} className="text-slate-400" />

                <input
                  placeholder="Search..."
                  className="bg-transparent outline-none"
                />
              </div>

              <button className="relative rounded-full bg-slate-100 p-3">
                <Bell size={20} />

                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
              </button>
            </div>
          </div>
        </header>

        <div className="p-5 lg:p-8">{children}</div>
      </main>
    </section>
  );
}