import { useLanguage } from "../language";
import { useEffect, useState } from 'react';

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');

function ContactModal({ isOpen, onClose }: Props) {
  const t = useLanguage();
  const [form, setForm] = useState({
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    consulta: '',
  });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    if (isOpen) {
      document.addEventListener('keydown', onEsc);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onEsc);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ ...form, website: new FormData(e.currentTarget).get("website") }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || data?.ok !== true) {
        setError(res.status === 429 ? "limit" : res.status === 400 ? "invalid" : "failed");
        return;
      }

      setSent(true);
      setTimeout(() => {
        setSent(false);
        setForm({
          nombre: '',
          apellido: '',
          email: '',
          telefono: '',
          consulta: '',
        });
        onClose();
      }, 2200);
    } catch {
      setError("network");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button
          className="modal-close"
          onClick={onClose}
          aria-label={t("Cerrar", "Close")}
          type="button"
        >
          ×
        </button>

        {sent ? (
          <div className="modal-success">
            <div className="modal-success-icon">✓</div>
            <h3>{t("¡Mensaje enviado!", "Message sent!")}</h3>
            <p>{t("Te voy a responder lo antes posible.", "I’ll get back to you as soon as possible.")}</p>
          </div>
        ) : (
          <>
            <span className="section-kicker">{t("Contacto", "Contact")}</span>
            <h3 className="modal-title">{t("Contame tu idea", "Tell me about your idea")}</h3>
            <p className="modal-sub">
              {t("Completá el formulario y te respondo en menos de 24h.", "Fill out the form and I’ll get back to you within 24 hours.")}
            </p>

            <form onSubmit={handleSubmit} className="modal-form">
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="contact-trap" />
              <div className="modal-row">
                <div className="modal-field">
                  <label htmlFor="nombre">{t("Nombre", "First name")}</label>
                  <input
                    id="nombre"
                    maxLength={100}
                    required
                    type="text"
                    placeholder="Immortan"
                    value={form.nombre}
                    onChange={(e) =>
                      setForm({ ...form, nombre: e.target.value })
                    }
                  />
                </div>

                <div className="modal-field">
                  <label htmlFor="apellido">{t("Apellido", "Last name")}</label>
                  <input
                    id="apellido"
                    maxLength={100}
                    required
                    type="text"
                    placeholder="Joe"
                    value={form.apellido}
                    onChange={(e) =>
                      setForm({ ...form, apellido: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="modal-field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  maxLength={254}
                  required
                  type="email"
                  placeholder="immortanjoe@email.com"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                />
              </div>

              <div className="modal-field">
                <label htmlFor="telefono">{t("Teléfono", "Phone")}</label>
                <input
                  id="telefono"
                  maxLength={40}
                  type="tel"
                  placeholder="351........"
                  value={form.telefono}
                  onChange={(e) =>
                    setForm({ ...form, telefono: e.target.value })
                  }
                />
              </div>

              <div className="modal-field">
                <label htmlFor="consulta">{t("Consulta", "Message")}</label>
                <textarea
                  id="consulta"
                  maxLength={5000}
                  required
                  rows={4}
                  placeholder={t("Contame sobre tu proyecto...", "Tell me about your project...")}
                  value={form.consulta}
                  onChange={(e) =>
                    setForm({ ...form, consulta: e.target.value })
                  }
                />
              </div>

              {error && (
                <p
                  role="alert"
                  style={{
                    color: '#ff6b6b',
                    fontSize: 14,
                    margin: 0,
                  }}
                >
                  {error === "limit" ? t("Demasiados intentos. Probá en un minuto.", "Too many attempts. Try again in a minute.")
                    : error === "invalid" ? t("Revisá los campos.", "Check your entries.")
                    : error === "network" ? t("No se pudo conectar al servidor.", "Could not reach the server.")
                    : t("No se confirmó el envío. Probá más tarde.", "Delivery could not be confirmed. Try again later.")}
                </p>
              )}

              <button
                type="submit"
                className="modal-submit"
                disabled={loading}
              >
                {loading ? t("Enviando...", "Sending...") : t("Enviar mensaje", "Send message")}
                {!loading && <span>↗</span>}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default ContactModal;
