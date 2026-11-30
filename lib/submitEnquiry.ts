export type EnquiryForm = {
  name: string;
  phone: string;
  clinic: string;
  notes: string;
};

export function enquiryClientError(input: EnquiryForm) {
  const digits = input.phone.replace(/\D/g, "");
  const mobile =
    digits.length === 12 && digits.startsWith("91")
      ? digits.slice(2)
      : digits.length === 11 && digits.startsWith("0")
        ? digits.slice(1)
        : digits;
  if (!/^\d{10}$/.test(mobile)) return "Enter a 10-digit mobile number.";
  return "";
}

export async function submitEnquiry(input: EnquiryForm, page = "") {
  const problem = enquiryClientError(input);
  if (problem) throw new Error(problem);
  const response = await fetch("/api/enquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...input, page }),
  });
  const data = (await response.json().catch(() => null)) as { error?: string } | null;
  if (!response.ok) {
    throw new Error(data?.error || "Could not send your enquiry.");
  }
}
