import { API_URL } from "@/lib/config";

export interface FraudReport {
  impostorDetails: string;
  contactInfo: string;
  comments: string;
}

export async function submitFraudReport(report: FraudReport): Promise<void> {
  const response = await fetch(`${API_URL}/api/Fraud`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(report),
  });

  if (response.status === 400) {
    const message = await response.text();
    throw new Error(message.replace(/^"|"$/g, "") || "Datos inválidos.");
  }

  if (!response.ok) {
    throw new Error("No se pudo enviar el reporte. Intente de nuevo más tarde.");
  }
}
