import React, { useState } from "react";
import { X, Landmark, CheckCircle2 } from "lucide-react";
import { useApp } from "../../context/AppContext";

export default function PaymentModal({ course, onClose }) {
  const { submitPaymentProof } = useApp();
  const [senderName, setSenderName] = useState("");
  const [reference, setReference] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!course) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    await submitPaymentProof({
      courseId: course.id,
      courseTitle: course.title,
      senderName: senderName.trim(),
      reference: reference.trim(),
    });
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-lg border border-ash-200 bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between border-b border-ash-200 pb-3">
          <div className="flex items-center gap-2">
            <Landmark className="h-5 w-5 text-ash-900" />
            <h2 className="text-xl font-bold text-ash-900">Unlock Intermediate — ₦5,000</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 text-ash-700 hover:bg-ash-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {submitted ? (
          <div className="space-y-4 py-3 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-700" />
            <h3 className="text-lg font-bold text-ash-900">Payment Proof Submitted</h3>
            <p className="text-sm leading-relaxed text-ash-700">
              Your ₦5,000 verification request for <strong>{course.title}</strong> is now logged for
              admin review. You can also send your transfer receipt to{" "}
              <strong>alambajames05@gmail.com</strong>.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded bg-ash-900 py-2 text-sm font-medium text-white"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5 rounded border border-ash-200 bg-ash-50 p-4 text-sm">
              <p className="font-semibold text-ash-900">Course: {course.title}</p>
              <p className="text-ash-800">Amount: ₦5,000</p>
              <p className="text-ash-800">Account Name: ALAMBA JAMES NIRI</p>
              <p className="text-ash-800">Account Number: 0742530811</p>
              <p className="text-ash-800">Bank: GTBANK PLC</p>
              <p className="text-xs text-ash-700">Receipt Contact: alambajames05@gmail.com</p>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-ash-900">
                Sender Account Name
              </label>
              <input
                type="text"
                required
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                className="w-full rounded border border-ash-300 px-3 py-2 text-sm text-ash-900"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-ash-900">
                Transfer Session ID / Reference
              </label>
              <input
                type="text"
                required
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                className="w-full rounded border border-ash-300 px-3 py-2 text-sm text-ash-900"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded bg-ash-900 py-2.5 text-sm font-medium text-white hover:bg-ash-800"
            >
              Submit Payment for Verification
            </button>
          </form>
        )}
      </div>
    </div>
  );
}