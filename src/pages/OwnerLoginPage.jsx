import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, ShieldAlert } from "lucide-react";
import { demoOwnerCredentials } from "../data/salonData";
import { useSalon } from "../context/SalonContext";

export function OwnerLoginPage() {
  const { isOwnerLoggedIn, setIsOwnerLoggedIn } = useSalon();
  const navigate = useNavigate();
  const [email, setEmail] = useState(demoOwnerCredentials.email);
  const [passcode, setPasscode] = useState(demoOwnerCredentials.passcode);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOwnerLoggedIn) {
      navigate("/owner-dashboard", { replace: true });
    }
  }, [isOwnerLoggedIn, navigate]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (
      email.trim() === demoOwnerCredentials.email &&
      passcode === demoOwnerCredentials.passcode
    ) {
      setIsOwnerLoggedIn(true);
      navigate("/owner-dashboard");
    } else {
      setError("Invalid demo credentials. Use the demo email and passcode shown below.");
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 sm:py-24">
      <div className="bg-[#F1EAE0] border border-[#E2D8CA] rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#C81E24] font-semibold">
            <Lock className="w-3.5 h-3.5" />
            <span>Owner Area (Demo Only)</span>
          </div>
          <h1 className="font-display text-3xl font-semibold text-[#161514]">
            Owner Login
          </h1>
        </div>

        <div className="bg-[#FAF7F2] border border-[#B8924A]/50 rounded-xl p-3.5 flex items-start gap-2.5 text-xs text-[#5C544D]">
          <ShieldAlert className="w-4 h-4 text-[#C81E24] shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-[#161514]">Demo Login Only — Not Real Security</p>
            <p className="mt-0.5">{demoOwnerCredentials.disclaimer}</p>
            <p className="mt-2 font-mono-num text-[11px] text-[#161514]">
              Email: {demoOwnerCredentials.email}
              <br />
              Passcode: {demoOwnerCredentials.passcode}
            </p>
          </div>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#161514] mb-1.5">
              Demo Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E2D8CA] text-sm focus:outline-none focus:border-[#C81E24]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#161514] mb-1.5">
              Demo Passcode
            </label>
            <input
              type="password"
              required
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E2D8CA] text-sm focus:outline-none focus:border-[#C81E24]"
            />
          </div>

          {error && <p className="text-xs text-[#C81E24] font-medium">{error}</p>}

          <button
            type="submit"
            className="w-full bg-[#161514] hover:bg-[#C81E24] text-[#FAF7F2] text-sm font-semibold py-3 rounded-full transition-colors cursor-pointer"
          >
            Enter Owner Dashboard (Demo)
          </button>
        </form>
      </div>
    </div>
  );
}
