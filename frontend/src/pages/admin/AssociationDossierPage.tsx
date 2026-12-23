import { useEffect, useState, type ReactNode } from "react";
import { AssociationRejectionDialog } from "@/components/AssociationRejectionDialog";
import { Link, useLocation, useParams } from "react-router-dom";
import {
  getAssociations,
  rejectAssociation,
  validateAssociation,
  type AssociationAdmin,
} from "@/services/admin";

type DossierLocationState = { association?: AssociationAdmin } | null;

export function AssociationDossierPage() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const initialAssociation = (location.state as DossierLocationState)
    ?.association;
  const matchingAssociation =
    initialAssociation?.id === Number(id) ? initialAssociation : null;
  const [association, setAssociation] = useState<AssociationAdmin | null>(
    matchingAssociation,
  );
  const [loading, setLoading] = useState(!matchingAssociation);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [processing, setProcessing] = useState(false);
  const [decisionMessage, setDecisionMessage] = useState("");
  const [decisionError, setDecisionError] = useState("");
  const [showRejection, setShowRejection] = useState(false);

  async function handleDecision(decision: "validate" | "reject", reason = "") {
    if (!association || association.statut !== "EN_ATTENTE" || processing)
      return;
    setProcessing(true);
    setDecisionMessage("");
    setDecisionError("");
    try {
      const updated =
        decision === "validate"
          ? await validateAssociation(association.id)
          : await rejectAssociation(association.id, reason);
      setAssociation(updated);
      setShowRejection(false);
      setDecisionMessage(
        decision === "validate"
          ? "L’association a été validée."
          : "La demande d’association a été refusée.",
      );
    } catch {
      setDecisionError("Impossible d’enregistrer la décision. Réessayez.");
    } finally {
      setProcessing(false);
    }
  }

  useEffect(() => {
    if (matchingAssociation) {
      setAssociation(matchingAssociation);
      setLoading(false);
      setError("");
      return;
    }

    let cancelled = false;
    const associationId = Number(id);
    if (!Number.isSafeInteger(associationId) || associationId <= 0) {
      setAssociation(null);
      setError("Dossier introuvable.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");
    setAssociation(null);
    Promise.all([
      getAssociations("EN_ATTENTE"),
      getAssociations("VALIDEE"),
      getAssociations("REFUSEE"),
    ])
      .then((lists) => {
        if (cancelled) return;
        const found = lists.flat().find((item) => item.id === associationId);
        if (found) setAssociation(found);
        else setError("Dossier introuvable.");
      })
      .catch(() => {
        if (!cancelled)
          setError("Impossible de charger le dossier. Réessayez.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id, matchingAssociation, attempt]);

  return (
    <main className="min-h-screen w-full bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-5xl px-3 py-4 sm:px-8 sm:py-6 lg:px-12">
        <Link
          to="/admin/associations"
          className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline"
        >
          ← Retour aux associations
        </Link>
        {loading ? (
          <p role="status" className="rounded-xl bg-white p-8 text-slate-600">
            Chargement du dossier…
          </p>
        ) : error ? (
          <div
            role="alert"
            className="rounded-xl border border-rose-200 bg-white p-6 text-rose-700"
          >
            <p>{error}</p>
            {error.startsWith("Impossible") && (
              <button
                type="button"
                onClick={() => setAttempt((value) => value + 1)}
                className="mt-3 font-semibold underline"
              >
                Réessayer
              </button>
            )}
          </div>
        ) : association ? (
          <article className="min-w-0 rounded-2xl border border-blue-100 bg-white p-4 shadow-sm sm:p-8">
            <div className="mb-5 flex items-start gap-3 border-b border-slate-100 pb-4 sm:mb-7 sm:items-center sm:gap-4 sm:pb-6">
              {association.logo && association.logoContentType && (
                <img
                  src={`data:${association.logoContentType};base64,${association.logo}`}
                  alt={`Logo de ${association.nom}`}
                  className="size-12 shrink-0 rounded-xl border border-slate-200 object-contain p-1 sm:size-16"
                />
              )}
              <div className="min-w-0">
                <p className="text-sm font-semibold text-blue-700">
                  Dossier d’inscription
                </p>
                <h1 className="wrap-anywhere text-xl font-extrabold text-slate-950 sm:text-2xl">
                  {association.nom}
                </h1>
                <p className="mt-1 text-sm text-slate-600">
                  Inscription le {formatDate(association.dateInscription)}
                </p>
              </div>
            </div>
            <div className="grid min-w-0 gap-5 lg:grid-cols-2 lg:gap-6">
              <DetailGroup title="Informations de l’association">
                <Detail label="Description" value={association.description} />
                <Detail
                  label="Domaine d’action"
                  value={association.domaineAction}
                />
                <Detail label="Adresse" value={association.adresse} />
                <Detail label="Ville" value={association.ville} />
                <Detail label="Téléphone" value={association.telephone} />
                <Detail label="Site web" value={association.siteWeb} />
                <Detail
                  label="Statut juridique"
                  value={association.statutJuridique}
                />
                <Detail
                  label="Numéro d’enregistrement"
                  value={association.numeroEnregistrement}
                />
                {association.motifRefus && (
                  <Detail
                    label="Motif du refus"
                    value={association.motifRefus}
                  />
                )}
                <Detail
                  label="Statut de la demande"
                  value={
                    {
                      EN_ATTENTE: "En attente",
                      VALIDEE: "Validée",
                      REFUSEE: "Refusée",
                    }[association.statut]
                  }
                />
              </DetailGroup>
              <DetailGroup title="Informations du responsable">
                <Detail
                  label="Nom complet"
                  value={association.responsableNom}
                />
                <Detail label="E-mail" value={association.responsableEmail} />
                <Detail
                  label="Téléphone"
                  value={association.responsableTelephone}
                />
                <Detail
                  label="Fonction"
                  value={association.responsableFonction}
                />
              </DetailGroup>
            </div>
            {decisionMessage && (
              <p
                role="status"
                className="mt-6 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800"
              >
                {decisionMessage}
              </p>
            )}
            {decisionError && (
              <p
                role="alert"
                className="mt-6 rounded-xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700"
              >
                {decisionError}
              </p>
            )}
            {association.statut === "EN_ATTENTE" && (
              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5 sm:flex sm:justify-end">
                <button
                  type="button"
                  disabled={processing}
                  onClick={() => void handleDecision("validate")}
                  className="min-h-11 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700 disabled:opacity-50"
                >
                  Valider
                </button>
                <button
                  type="button"
                  disabled={processing}
                  onClick={() => setShowRejection(true)}
                  className="min-h-11 rounded-xl bg-rose-100 px-5 py-2.5 text-sm font-bold text-rose-700 hover:bg-rose-200 disabled:opacity-50"
                >
                  Refuser
                </button>
              </div>
            )}
            {showRejection && (
              <AssociationRejectionDialog
                name={association.nom}
                processing={processing}
                onCancel={() => setShowRejection(false)}
                onConfirm={(reason) => void handleDecision("reject", reason)}
              />
            )}
          </article>
        ) : null}
      </div>
    </main>
  );
}

function DetailGroup({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="min-w-0">
      <h2 className="mb-3 font-bold text-slate-800">{title}</h2>
      <dl className="space-y-3 rounded-xl border border-blue-100 bg-blue-50/40 p-3 sm:p-4">
        {children}
      </dl>
    </section>
  );
}

function Detail({ label, value }: { label: string; value: string | null }) {
  return (
    <div className="grid min-w-0 gap-1 text-sm sm:grid-cols-[minmax(7rem,0.7fr)_minmax(0,1fr)] sm:gap-3">
      <dt className="text-slate-600">{label}</dt>
      <dd className="wrap-anywhere font-medium text-slate-900">
        {value?.trim() || "—"}
      </dd>
    </div>
  );
}

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium" }).format(date);
}
