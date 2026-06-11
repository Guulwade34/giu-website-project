import { Mail } from "lucide-react";

export default function GmailButton({
  email,
  text = "Send Email",
  className = "",
}) {
  return (
    <a
      href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`}
      target="_blank"
      rel="noreferrer"
      className={`flex items-center gap-2 ${className}`}
    >
      <Mail size={16} />
      {text}
    </a>
  );
}