import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Send, AlertCircle, CheckCircle, Loader2 } from "lucide-react";

import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import heroImage from "@/assets/hero-cyber.jpg";

const UnderConstruction = () => {
  // Estados para manejar el formulario
  const [impostorDetails, setImpostorDetails] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [comments, setComments] = useState("");

  // Estados de la experiencia de usuario (Carga, Éxito, Error)
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (!impostorDetails.trim() || !contactInfo.trim() || !comments.trim()) {
      setError("Todos los campos del formulario son obligatorios!");
      return;
    }

    setLoading(true);

    const fraudReport = {
      impostorDetails: impostorDetails.trim(),
      contactInfo: contactInfo.trim(),
      comments: comments.trim()
    };

    try {
    const response = await fetch("https://examenfinalprograiv.runasp.net/api/fraud", {        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(fraudReport),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Error al enviar el reporte.");
      }

      setSuccess(true);
      setImpostorDetails("");
      setContactInfo("");
      setComments("");
    } catch (err) {
      setError(err.message || "No se pudo conectar con el servidor backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main
        id="main-content"
        className="relative flex-1 flex items-center justify-center overflow-hidden mt-20"
      >
        {/* Background gradient & image opacities adjusted for clarity */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/10 to-slate-900/20 opacity-95" />
        <div
          className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-5"
          style={{ backgroundImage: `url(${heroImage})` }}
        />

        {/* Content Container - Adaptado al estilo blanco y limpio de la imagen */}
        <section className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-2xl mx-auto bg-white p-8 sm:p-10 rounded-xl border border-slate-200 text-slate-900 shadow-xl space-y-8">
            
            <div className="text-center border-b border-slate-100 pb-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400 font-semibold mb-1">
                LabCIBE-UNA
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
                Reportar Intento de Fraude
              </h1>
            </div>

            {success && (
              <div className="flex items-center gap-2 p-4 text-sm bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl">
                <CheckCircle className="w-5 h-5 shrink-0 text-emerald-500" />
                <span>¡Reporte enviado con éxito! Gracias por su colaboración.</span>
              </div>
            )}

            {error && (
              <div className="flex items-center gap-2 p-4 text-sm bg-red-50 border border-red-200 text-red-700 rounded-xl">
                <AlertCircle className="w-5 h-5 shrink-0 text-red-500" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              
              {/* Sección: Detalles sobre el impostor */}
              <div className="space-y-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-800">Detalles sobre el impostor</h2>
                  <p className="text-sm text-slate-500">Comparta lo que sepa sobre quién decía ser el estafador.</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-slate-700">
                    Nombre de la persona, empresa o entidad que decía ser el impostor <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Ej: Nombre falso, entidad que finge representar..."
                    value={impostorDetails}
                    onChange={(e) => setImpostorDetails(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-800 placeholder:text-slate-400 transition-all shadow-sm"
                  />
                </div>
              </div>

              {/* Sección: Medio de contacto */}
              <div className="space-y-3">
                <label className="block text-sm font-semibold text-slate-700">
                  Número, correo o usuario desde el que contactó <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Ej: Número de teléfono, correo o usuario de red social"
                  value={contactInfo}
                  onChange={(e) => setContactInfo(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-800 placeholder:text-slate-400 transition-all shadow-sm"
                />
              </div>

              {/* Sección: Comentarios */}
              <div className="space-y-4 pt-2 border-t border-slate-100">
                <div>
                  <h2 className="text-xl font-bold text-slate-800">Comentarios</h2>
                  <p className="text-sm text-slate-500">
                    Describa lo que ocurrió con el mayor detalle posible. Mencione URLs, números, montos o fechas si las recuerda. No incluya contraseñas ni información bancaria completa. <span className="text-red-500">*</span>
                  </p>
                </div>
                <div>
                  <textarea
                    rows={5}
                    placeholder="Describa brevemente cómo sucedió el intento de fraude..."
                    value={comments}
                    onChange={(e) => setComments(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-800 placeholder:text-slate-400 transition-all shadow-sm resize-none"
                  />
                </div>
              </div>

              {/* Botonera de acciones */}
              <div className="pt-4 flex flex-col sm:flex-row gap-3 border-t border-slate-100">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Enviar Reporte
                    </>
                  )}
                </button>

                <Link
                  to="/reportes"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-xl shadow-md transition-all"
                >
                  Ver Reportes
                </Link>

                <Link
                  to="/"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition-all border border-slate-200"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Volver
                </Link>
              </div>
            </form>

          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default UnderConstruction;