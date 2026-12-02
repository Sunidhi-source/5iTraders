import { motion } from "framer-motion";
import { Trophy, ArrowRight } from "lucide-react";
import { useGoToContact } from "../lib/scrollTo";
import banner from "../assets/funded/funded-account-banner.webp";

export default function FundedAccount() {
  const goToContact = useGoToContact();

  function getStarted() {
    goToContact({
      planName: "Funded Account (Passed within 1 week)",
      service: "Funded Account",
    });
  }

  return (
    <section className="relative overflow-hidden pt-40 pb-24 md:pt-48 md:pb-32">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
      <div className="container-xl relative px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="eyebrow inline-flex items-center gap-2 justify-center">
            <Trophy className="h-3.5 w-3.5" /> Prop Firm Challenges
          </span>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-mist md:text-5xl">
            Funded Account
          </h1>
          <p className="mt-5 text-mist/60">
            Get your funded account passed within 1 week.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto mt-12 max-w-xl overflow-hidden rounded-2xl border border-signal/30 shadow-[0_20px_60px_-20px_rgba(36,144,243,0.35)]"
        >
          <img
            src={banner}
            alt="5i Traders — get your funded account passed within 1 week"
            className="block h-auto w-full"
            width={1199}
            height={1312}
          />
        </motion.div>

        <div className="mt-10 text-center">
          <button onClick={getStarted} className="btn-primary inline-flex items-center gap-2">
            Get your funded account <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
