import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  FileCheck2,
  ShieldCheck,
  Upload,
} from "lucide-react";

export default function Verification({ next, back, updateData, data }) {
  const [registrationNumber, setRegistrationNumber] = useState("");
  const [fileName, setFileName] = useState("");
  const isBuyer = data?.businessType === "buyer";

  const handleContinue = () => {
    updateData({
      verification: {
        registrationNumber,
        fileName,
      },
    });
    next();
  };

  return (
    <section className="create-account-shell min-h-screen py-10">
      <div className="mx-auto max-w-[900px] px-5">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <h1 className="text-3xl font-bold text-[#172343] md:text-4xl">
            Verify Your Business
          </h1>
          <p className="mt-2 font-semibold text-[#dfa62f]">
            Step 3 of {isBuyer ? 4 : 5} - Verification
          </p>
        </motion.div>

        <div className="mb-6 rounded-lg border border-[#dfa62f]/25 bg-[#0a1b2a] px-5 py-4 text-sm text-[#aab4be]">
          {isBuyer
            ? "Share a business document so IGBN can verify your buyer account."
            : "Share a business document so IGBN can verify your account."}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-[#dfa62f]/25 bg-white p-6 shadow-sm md:p-8"
        >
          <div className="mb-6 flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0a1b2a] text-[#dfa62f]">
              <BadgeCheck size={22} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#172343]">
                Business Verification
              </h2>
              <p className="mt-1 text-sm text-[#667085]">
                Add your registration number and upload one supporting document.
              </p>
            </div>
          </div>

          <label className="mb-2 block text-sm font-semibold text-[#172343]" htmlFor="registration-number">
            Business Registration Number
          </label>
          <input
            id="registration-number"
            value={registrationNumber}
            onChange={(event) => setRegistrationNumber(event.target.value)}
            placeholder="Enter your registration or tax ID"
            className="h-11 w-full rounded-lg border border-[#dfe3eb] px-4 text-sm outline-none focus:border-[#dfa62f]"
          />

          <label className="mt-6 block text-sm font-semibold text-[#172343]" htmlFor="verification-document">
            Supporting Document
          </label>
          <label
            htmlFor="verification-document"
            className="mt-2 flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#dfa62f]/50 bg-[#0a1b2a] px-5 py-6 text-center"
          >
            <Upload size={24} className="mb-2 text-[#dfa62f]" />
            <span className="text-sm font-semibold text-[#e2e5e8]">
              Upload a business registration certificate
            </span>
            <span className="mt-1 text-xs text-[#aab4be]">
              PDF, JPG, or PNG
            </span>
            <input
              id="verification-document"
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) {
                  setFileName(file.name);
                }
              }}
            />
            {fileName && (
              <span className="mt-2 text-xs font-medium text-[#dfa62f]">
                Selected: {fileName}
              </span>
            )}
          </label>

          <div className="mt-5 flex items-start gap-3 rounded-lg border border-[#dfa62f]/20 bg-[#0a1b2a] p-4">
            <FileCheck2 size={20} className="mt-0.5 shrink-0 text-[#dfa62f]" />
            <p className="text-sm text-[#aab4be]">
              Your documents are used only to review your business account.
            </p>
          </div>

          <div className="mt-7 flex flex-col-reverse justify-between gap-3 sm:flex-row">
            <button
              type="button"
              onClick={back}
              className="flex items-center justify-center gap-2 rounded-lg border border-[#dfa62f]/30 px-6 py-3 text-sm font-semibold text-[#e2e5e8]"
            >
              <ArrowLeft size={16} /> Back
            </button>
            <button
              type="button"
              onClick={handleContinue}
              className="flex items-center justify-center gap-2 rounded-lg bg-[#dfa62f] px-8 py-3 text-sm font-semibold text-[#07111b]"
            >
              Submit for Verification <ArrowRight size={16} />
            </button>
          </div>

          <div className="mt-5 flex items-center justify-center gap-2 text-xs text-[#aab4be]">
            <ShieldCheck size={15} className="text-[#dfa62f]" />
            Secure and confidential review
          </div>
        </motion.div>
      </div>
    </section>
  );
}
