import { jsPDF } from "jspdf";

const PLUM = [75, 29, 82];
const VIOLET = [30, 11, 36];
const INK = [15, 15, 18];
const MUTED = [110, 104, 116];
const MAUVE = [185, 139, 212];
const WHITE = [255, 255, 255];

const CORE = [
  "Facilities support and base operations services",
  "Program and administrative management",
  "Logistics, warehousing and inventory support",
  "Construction, renovation and repair support",
  "Workforce, training and staffing support",
];

const NAICS = [
  ["561210", "Facilities Support Services"],
  ["541611", "Administrative Management Consulting"],
  ["561720", "Janitorial Services"],
  ["236220", "Commercial and Institutional Building Construction"],
  ["561110", "Office Administrative Services"],
];

const DATA = [
  ["Legal entity", "Hafiz Federal LLC"],
  ["Structure", "Limited liability company - State of Hawaii"],
  ["Parent", "Hafiz Group LLC"],
  ["Launch", "January 2027"],
  ["UEI / CAGE", "Available on request"],
  ["Socioeconomic status", "Available on request"],
];

export function downloadCapabilityStatement() {
  const doc = new jsPDF({ unit: "pt", format: "letter" });
  const W = 612;
  const M = 48;
  const CW = W - M * 2;

  doc.setFillColor(...VIOLET);
  doc.rect(0, 0, W, 156, "F");
  doc.setFillColor(...PLUM);
  doc.rect(0, 156, W, 6, "F");

  doc.setTextColor(...WHITE);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("HAFIZ FEDERAL LLC", M, 70);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(...MAUVE);
  doc.text("Capability Statement", M, 94);

  doc.setFontSize(8);
  doc.setTextColor(220, 210, 226);
  doc.text("A HAFIZ GROUP LLC COMPANY", M, 120);

  doc.setFontSize(9);
  doc.text("Launching January 2027", W - M, 70, { align: "right" });
  doc.text("Honolulu, Hawaii", W - M, 85, { align: "right" });
  doc.text("inquiries@hafizgroup.com", W - M, 100, { align: "right" });

  let y = 200;

  const heading = (label) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(...PLUM);
    doc.text(label.toUpperCase(), M, y);
    y += 6;
    doc.setDrawColor(230, 226, 233);
    doc.setLineWidth(0.6);
    doc.line(M, y, W - M, y);
    y += 16;
  };

  const body = (text, size = 9.5, color = INK, gap = 14) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(size);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(text, CW);
    doc.text(lines, M, y);
    y += lines.length * (size + 3.4) + gap;
  };

  heading("Profile");
  body(
    "Hafiz Federal LLC is the federal services company of Hafiz Group LLC. The company is structured to deliver facilities, program and administrative support to federal civilian agencies, defense agencies, and state and local agencies, with documentation, compliance and accountability built in from the first day of performance."
  );

  heading("Core competencies");
  CORE.forEach((item) => {
    doc.setFillColor(...MAUVE);
    doc.circle(M + 2.5, y - 3, 1.8, "F");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(...INK);
    const lines = doc.splitTextToSize(item, CW - 16);
    doc.text(lines, M + 12, y);
    y += lines.length * 12.9 + 5;
  });
  y += 10;

  heading("Differentiators");
  body(
    "Hands-on client attention. The person who answers your call is the person accountable for delivery - one program manager, no account layer. Compliance and reporting are documented from day one. A parent group carries finance, insurance and back office, so the operating team stays on delivery. Registered in Hawaii and built for island logistics."
  );

  heading("NAICS codes");
  NAICS.forEach(([code, label]) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(...PLUM);
    doc.text(code, M, y);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...INK);
    doc.text(label, M + 56, y);
    y += 14;
  });
  y += 8;

  heading("Company data");
  DATA.forEach(([key, value]) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(...MUTED);
    doc.text(key, M, y);
    doc.setTextColor(...INK);
    doc.text(value, M + 130, y);
    y += 13.5;
  });

  doc.setDrawColor(230, 226, 233);
  doc.line(M, 726, W - M, 726);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(...MUTED);
  doc.text("Hafiz Federal LLC - A Hafiz Group LLC company - Honolulu, Hawaii", M, 742);
  doc.text("inquiries@hafizgroup.com", W - M, 742, { align: "right" });

  doc.save("Hafiz-Federal-Capability-Statement.pdf");
}