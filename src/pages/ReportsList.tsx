import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Loader2, AlertCircle, ShieldAlert } from "lucide-react";

import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import heroImage from "@/assets/hero-cyber.jpg";

interface FraudReport {
  id: number;
  impostorDetails: string;
  contactInfo: string;
  comments: string;
  createdAt: string;
}

const ReportsList = () => {
  const [reports, setReports] = useState<FraudReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchReports = async () => {
      try {
        // Consumir el endpoint GET en el puerto HTTP directo de tu consola
const response = await fetch("https://examenfinalprograiv.runasp.net/api/fraud");        
        if (!response.ok) {
          throw new Error("No se pudieron cargar los reportes del sistema.");
        }
        
        const data = await response.json();
        setReports(data);
      } catch (err: any) {
        setError(err.message || "Error de conexión con el backend.");
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main id="main-content" className="relative flex-1 flex flex-col mt-20 overflow-hidden">

        <div className="absolute inset-0 bg-gradient-hero opacity-95" />
        <div
          className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-15"
          style={{ backgroundImage: `url(${heroImage})` }}
        />

        <section className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1">
          <div className="max-w-4xl mx-auto bg-background/20 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-primary-foreground/10 text-primary-foreground shadow-2xl">
            
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 border-b border-primary-foreground/10 pb-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-2">
                  <ShieldAlert className="w-7 h-7 text-destructive" />
                  Consulta Pública de Reportes
                </h1>
                <p className="text-sm text-primary-foreground/70 mt-1">
                  Historial de alertas e intentos de fraude registrados.
                </p>
              </div>
              <Link
                to="/reportar-estafa"       
                className="inline-flex items-center gap-2 px-4 py-2 bg-secondary hover:bg-secondary/90 text-secondary-foreground text-sm font-semibold rounded-xl transition-all shrink-0 justify-center"
              >
                <ArrowLeft className="w-4 h-4" />
                Volver al Formulario
              </Link>
            </div>

            {loading && (
              <div className="flex flex-col items-center justify-center py-12 gap-3 text-primary-foreground/80">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
                <p className="text-sm font-medium">Consultando registros en tiempo real...</p>
              </div>
            )}

            {error && (
              <div className="flex items-center gap-3 p-4 bg-destructive/20 border border-destructive/40 text-destructive-foreground rounded-xl my-6">
                <AlertCircle className="w-6 h-6 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {!loading && !error && reports.length === 0 && (
              <div className="text-center py-12 border border-dashed border-primary-foreground/20 rounded-xl bg-background/10">
                <p className="text-lg text-primary-foreground/80">No hay reportes registrados todavía.</p>
              </div>
            )}

            {!loading && !error && reports.length > 0 && (
              <div className="overflow-x-auto rounded-xl border border-primary-foreground/10">
                <table className="w-full text-left border-collapse bg-background/10">
                  <thead>
                    <tr className="bg-primary-foreground/10 border-b border-primary-foreground/10 text-xs sm:text-sm font-semibold tracking-wider">
                      <th className="p-4">Detalles del Impostor</th>
                      <th className="p-4">Medio de Contacto</th>
                      <th className="p-4">Comentarios del Caso</th>
                      <th className="p-4 text-right">Fecha</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-primary-foreground/10 text-sm">
                    {reports.map((report) => (
                      <tr key={report.id} className="hover:bg-primary-foreground/5 transition-colors">
                        <td className="p-4 font-medium max-w-[200px] break-words">{report.impostorDetails}</td>
                        <td className="p-4 max-w-[180px] break-words text-primary-foreground/90">{report.contactInfo}</td>
                        <td className="p-4 max-w-[300px] break-words text-primary-foreground/75 leading-relaxed">{report.comments}</td>
                        <td className="p-4 text-right text-xs text-primary-foreground/60 whitespace-nowrap">
                          {new Date(report.createdAt).toLocaleDateString("es-CR")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ReportsList;