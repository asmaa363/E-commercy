import { FaEnvelope, FaLock, FaShieldAlt } from "react-icons/fa";

const features = [
  { icon: FaEnvelope, label: "Email Verification" },
  { icon: FaShieldAlt, label: "Secure Reset" },
  { icon: FaLock, label: "Encrypted" },
];

export default function Illustration() {
  return (
    <aside className="hidden text-center lg:block">
      <div
        aria-hidden="true"
        className="relative flex h-[480px] flex-col items-center justify-center overflow-hidden rounded-2xl bg-green-50 shadow-lg"
      >
        <span className="absolute left-10 top-10 size-[120px] rounded-full bg-green-100/60" />
        <span className="absolute right-24 top-24 size-20 rounded-full bg-green-100/60" />
        <span className="absolute bottom-14 right-12 size-40 rounded-full bg-green-100/60" />

        <div className="relative flex items-center gap-3">
          <div className="-rotate-12 rounded-2xl bg-white p-5 shadow-lg">
            <FaEnvelope className="text-2xl text-green-500" />
          </div>
          <div className="rotate-3 rounded-3xl bg-white p-5 shadow-xl">
            <div className="rounded-2xl bg-green-100 p-8">
              <FaLock className="text-4xl text-green-600" />
            </div>
          </div>
          <div className="rotate-12 rounded-2xl bg-white p-5 shadow-lg">
            <FaShieldAlt className="text-2xl text-green-500" />
          </div>
        </div>

        <div className="mt-8 flex gap-4">
          <span className="size-4 rounded-full bg-green-400" />
          <span className="size-4 rounded-full bg-green-400/80" />
          <span className="size-4 rounded-full bg-green-500/70" />
        </div>
      </div>

      <h2 className="mt-8 text-4xl font-bold text-gray-800">Reset Your Password</h2>
      <p className="mx-auto mt-4 max-w-2xl text-xl text-gray-600">
        Don&apos;t worry, it happens to the best of us. We&apos;ll help you get back into your account in no time.
      </p>
      <ul className="mt-5 flex justify-center gap-10 text-gray-500">
        {features.map(({ icon: Icon, label }) => (
          <li key={label} className="flex items-center gap-2">
            <Icon className="text-green-600" /> {label}
          </li>
        ))}
      </ul>
    </aside>
  );
}
