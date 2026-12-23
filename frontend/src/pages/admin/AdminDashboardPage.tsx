import axios from "axios";
import { AssociationRejectionDialog } from "@/components/AssociationRejectionDialog";
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import associationValidationHero from "@/assets/association-validation-hero.png";
import { Link } from "react-router-dom";
import {
  getAssociations,
  rejectAssociation,
  validateAssociation,
  type AssociationAdmin,
  type AssociationStatus,
} from "@/services/admin";

const statusTabs: { status: AssociationStatus; label: string }[] = [
  { status: "EN_ATTENTE", label: "Demandes en attente" },
  { status: "VALIDEE", label: "Associations validées" },
  { status: "REFUSEE", label: "Associations refusées" },
];

const statusLabels: Record<AssociationStatus, string> = {
  EN_ATTENTE: "En attente",
  VALIDEE: "Validée",
  REFUSEE: "Refusée",
};

const emptyLists: Record<AssociationStatus, AssociationAdmin[]> = {
  EN_ATTENTE: [],
  VALIDEE: [],
  REFUSEE: [],
};

export function AdminDashboardPage() {
  const [status, setStatus] = useState<AssociationStatus>("EN_ATTENTE");
  const [associationLists, setAssociationLists] = useState(emptyLists);
  const [counts, setCounts] = useState<Record<AssociationStatus, number>>({
    EN_ATTENTE: 0,
    VALIDEE: 0,
    REFUSEE: 0,
  });
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState<"recent" | "oldest">("recent");
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState<number | null>(null);
  const [rejection, setRejection] = useState<AssociationAdmin | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadAssociations = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const resultSets = await Promise.all(
        statusTabs.map(async ({ status: nextStatus }) => ({
          status: nextStatus,
          associations: await getAssociations(nextStatus),
        })),
      );
      const nextLists = { ...emptyLists };
      const nextCounts: Record<AssociationStatus, number> = {
        EN_ATTENTE: 0,
        VALIDEE: 0,
        REFUSEE: 0,
      };
      resultSets.forEach(({ status: resultStatus, associations }) => {
        nextLists[resultStatus] = associations;
        nextCounts[resultStatus] = associations.length;
      });
      setAssociationLists(nextLists);
      setCounts(nextCounts);
    } catch (loadError) {
      setError(getAdminError(loadError));
      setAssociationLists(emptyLists);
      setCounts({ EN_ATTENTE: 0, VALIDEE: 0, REFUSEE: 0 });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAssociations();
  }, [loadAssociations]);

  const associations = associationLists[status];
  const visibleAssociations = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("fr");
    return associations
      .filter(
        (association) =>
          !query ||
          [association.nom, association.ville, association.domaineAction].some(
            (value) => value?.toLocaleLowerCase("fr").includes(query),
          ),
      )
      .sort((first, second) => {
        const firstDate = new Date(first.dateInscription).getTime();
        const secondDate = new Date(second.dateInscription).getTime();
        return sortOrder === "recent"
          ? secondDate - firstDate
          : firstDate - secondDate;
      });
  }, [associations, search, sortOrder]);

  async function handleDecision(
    association: AssociationAdmin,
    decision: "validate" | "reject",
    reason = "",
  ) {
    setProcessingId(association.id);
    setError("");
    setNotice("");
    try {
      if (decision === "validate") {
        await validateAssociation(association.id);
        setNotice(`L’association « ${association.nom} » a été validée.`);
      } else {
        await rejectAssociation(association.id, reason);
        setRejection(null);
        setNotice(`La demande de « ${association.nom} » a été refusée.`);
      }
      await loadAssociations();
    } catch (actionError) {
      setError(getAdminError(actionError));
    } finally {
      setProcessingId(null);
    }
  }

  return (
    <main className="min-h-screen w-full bg-white text-slate-900">
      <div className="min-h-screen w-full bg-white">
        <div>
          <section
            id="overview"
            className="relative flex min-h-44 items-start overflow-hidden bg-[#e4f2fc] px-4 pt-4 pb-24 sm:min-h-44 sm:items-center sm:py-5 sm:pr-[38%] sm:pl-8 md:min-h-52"
          >
            <span className="mr-2 grid size-9 shrink-0 place-items-center text-blue-600 sm:mr-5 sm:size-16">
              <HeroShieldIcon />
            </span>
            <div className="relative z-10 max-w-xl">
              <h1 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-2xl md:text-3xl">
                Validation des associations
              </h1>
              <p className="mt-1.5 max-w-lg text-xs leading-5 text-slate-600 sm:text-sm sm:leading-6">
                Examinez les demandes d’associations souhaitant rejoindre la
                plateforme et validez leur inscription.
              </p>
            </div>
            <img
              src={associationValidationHero}
              alt=""
              className="absolute right-0 bottom-0 h-24 w-40 max-w-[50%] object-contain object-right-bottom mix-blend-multiply sm:h-full sm:w-[37%] sm:max-w-none"
            />
          </section>

          <section
            id="associations"
            aria-label="Demandes d’associations"
            aria-busy={loading}
            className="relative -mt-3 rounded-t-2xl bg-white px-3 pb-6 pt-2 sm:px-6 lg:px-12"
          >
            <div
              className="mb-5 grid grid-cols-3 gap-1 rounded-t-xl border-b border-slate-200 bg-white"
              role="tablist"
              aria-label="Filtrer les associations par statut"
            >
              {statusTabs.map((tab) => (
                <button
                  key={tab.status}
                  type="button"
                  role="tab"
                  aria-selected={status === tab.status}
                  onClick={() => {
                    setNotice("");
                    setStatus(tab.status);
                  }}
                  className={`min-w-0 rounded-t-xl border-b-2 px-1 py-3 text-xs font-semibold transition sm:px-3 sm:text-sm ${status === tab.status ? "border-blue-600 bg-sky-50 text-blue-700" : "border-transparent bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-800"}`}
                >
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span className="sm:hidden">{tab.status === "EN_ATTENTE" ? "En attente" : tab.status === "VALIDEE" ? "Validées" : "Refusées"}</span> ({counts[tab.status]})
                </button>
              ))}
            </div>

            <div className="mb-4 grid grid-cols-[minmax(0,1fr)_auto] gap-2 sm:gap-3 md:grid-cols-[minmax(0,1fr)_auto_auto]">
              <label className="relative col-span-2 block min-w-0 md:col-span-1">
                <span className="sr-only">
                  Rechercher une association, une ville ou un domaine
                </span>
                <SearchIcon />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  type="search"
                  placeholder="Rechercher une association, une ville, un domaine…"
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                />
              </label>
              <button
                type="button"
                onClick={() =>
                  setSortOrder((order) =>
                    order === "recent" ? "oldest" : "recent",
                  )
                }
                aria-label={`Trier les associations par date, ${sortOrder === "recent" ? "plus récentes en premier" : "plus anciennes en premier"}`}
                className="flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-blue-600"
              >
                <SortIcon />
                <span className="whitespace-nowrap text-xs font-semibold">
                  Trier par
                </span>
                <span className="whitespace-nowrap text-xs font-semibold text-slate-800">
                  {sortOrder === "recent" ? "Plus récentes" : "Plus anciennes"}
                </span>
              </button>
              <button
                type="button"
                onClick={() => void loadAssociations()}
                disabled={loading}
                aria-label="Actualiser les associations"
                title="Actualiser"
                className="grid h-11 place-items-center rounded-xl border border-slate-200 px-3 text-slate-500 hover:bg-slate-100 hover:text-blue-700 disabled:opacity-50"
              >
                <RefreshIcon />
              </button>
            </div>

            {notice && (
              <p
                role="status"
                className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
              >
                {notice}
              </p>
            )}
            {error && (
              <div
                role="alert"
                className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
              >
                <span>{error}</span>
                <button
                  type="button"
                  onClick={() => void loadAssociations()}
                  className="font-semibold underline"
                >
                  Réessayer
                </button>
              </div>
            )}

            {loading ? (
              <p
                role="status"
                className="py-12 text-center text-sm text-slate-600"
              >
                Chargement des associations…
              </p>
            ) : !error && associations.length === 0 ? (
              <EmptyState status={status} />
            ) : !error && visibleAssociations.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-10 text-center text-sm text-slate-600">
                Aucune association ne correspond à votre recherche.
              </div>
            ) : !error && visibleAssociations.length > 0 ? (
              <div className="rounded-xl lg:border lg:border-slate-200">
                <table className="block w-full border-collapse text-left text-sm lg:table">
                  <thead className="hidden bg-blue-50/80 text-xs font-semibold text-slate-600 lg:table-header-group">
                    <tr>
                      <th scope="col" className="px-4 py-3.5">
                        Association
                      </th>
                      <th scope="col" className="px-4 py-3.5">
                        Ville
                      </th>
                      <th scope="col" className="px-4 py-3.5">
                        Statut
                      </th>
                      <th scope="col" className="w-44 px-4 py-3.5">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="grid gap-3 bg-white lg:table-row-group lg:divide-y lg:divide-slate-100">
                    {visibleAssociations.map((association) => (
                      <AssociationRows
                        key={association.id}
                        association={association}
                        processing={processingId === association.id}
                        onDecision={(decision) => {
                          if (decision === "reject") setRejection(association);
                          else void handleDecision(association, decision);
                        }}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
          </section>
        </div>

        <footer className="grid gap-4 border-t border-slate-100 bg-sky-50/70 px-5 py-5 text-center sm:grid-cols-3 sm:px-8">
          <FooterMessage
            icon={<ShieldCheckIcon />}
            title="Des associations fiables et engagées"
          />
          <FooterMessage
            icon={<HeartIcon />}
            title="Un processus de validation transparent"
          />
          <FooterMessage
            icon={<PeopleIcon />}
            title="Ensemble pour un plus grand impact"
          />
        </footer>
        {rejection && <AssociationRejectionDialog name={rejection.nom} processing={processingId === rejection.id}
          onCancel={() => setRejection(null)} onConfirm={(reason) => void handleDecision(rejection, "reject", reason)} />}
      </div>
    </main>
  );
}

function EmptyState({ status }: { status: AssociationStatus }) {
  const label =
    status === "EN_ATTENTE"
      ? "en attente"
      : status === "VALIDEE"
        ? "validée"
        : "refusée";
  return (
    <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-12 text-center">
      <h2 className="font-semibold text-slate-800">
        Aucune association {label}
      </h2>
      <p className="mt-2 text-sm text-slate-600">
        Les demandes correspondant à ce statut apparaîtront ici.
      </p>
    </div>
  );
}

type AssociationRowsProps = {
  association: AssociationAdmin;
  processing: boolean;
  onDecision: (decision: "validate" | "reject") => void;
};

function AssociationRows({
  association,
  processing,
  onDecision,
}: AssociationRowsProps) {
  return (
    <>
      <tr className="grid grid-cols-2 gap-x-4 gap-y-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:bg-blue-50/40 lg:table-row lg:rounded-none lg:border-0 lg:p-0">
        <td className="col-span-2 min-w-0 lg:table-cell lg:px-4 lg:py-3.5">
          <div className="flex items-center gap-3">
            <AssociationAvatar association={association} />
            <Link
              to={`/admin/associations/${association.id}`}
              state={{ association }}
              className="min-w-0 break-words text-left"
            >
              <span className="block font-bold text-slate-900 hover:text-blue-700">
                {association.nom}
              </span>
              <span className="mt-1 block max-w-sm text-xs leading-4 text-slate-500">
                {association.description ??
                  association.domaineAction ??
                  "Association inscrite sur VolunteerConnect."}
              </span>
            </Link>
          </div>
        </td>
        <td className="min-w-0 text-slate-700 lg:table-cell lg:px-4 lg:py-3.5">
          <span className="mb-1 block text-xs font-semibold text-slate-500 lg:hidden">Ville</span>
          <span className="inline-flex items-center gap-1.5">
            <MapPinIcon />
            {association.ville ?? "—"}
          </span>
        </td>
        <td className="min-w-0 lg:table-cell lg:px-4 lg:py-3.5">
          <span className="mb-1 block text-xs font-semibold text-slate-500 lg:hidden">Statut</span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${association.statut === "EN_ATTENTE" ? "bg-amber-50 text-amber-700 ring-1 ring-amber-200" : association.statut === "VALIDEE" ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200" : "bg-rose-50 text-rose-700 ring-1 ring-rose-200"}`}
          >
            <StatusIcon status={association.statut} />
            {statusLabels[association.statut]}
          </span>
        </td>
        <td className="col-span-2 border-t border-slate-100 pt-3 lg:table-cell lg:w-44 lg:border-0 lg:px-4 lg:py-3.5">
          <div className="mx-auto grid w-full grid-cols-2 gap-1.5 lg:w-36">
            <Link
              to={`/admin/associations/${association.id}`}
              state={{ association }}
              className="col-span-2 rounded-lg border border-blue-300 bg-white px-2 py-1.5 text-center text-xs font-bold text-blue-700 hover:bg-blue-50"
            >
              Voir dossier
            </Link>
            {association.statut === "EN_ATTENTE" ? (
              <>
                <button
                  type="button"
                  disabled={processing}
                  onClick={() => onDecision("validate")}
                  className="inline-flex items-center justify-center gap-1 rounded-lg bg-emerald-600 px-1 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-50"
                >
                  <CheckIcon />
                  {processing ? "En cours…" : "Valider"}
                </button>
                <button
                  type="button"
                  disabled={processing}
                  onClick={() => onDecision("reject")}
                  className="inline-flex items-center justify-center gap-1 rounded-lg bg-rose-100 px-1 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-200 disabled:opacity-50"
                >
                  <CloseIcon />
                  Refuser
                </button>
              </>
            ) : (
              <span className="col-span-2 text-right text-xs text-slate-400">
                Demande traitée
              </span>
            )}
          </div>
        </td>
      </tr>
    </>
  );
}

function AssociationAvatar({ association }: { association: AssociationAdmin }) {
  if (association.logo && association.logoContentType) {
    return (
      <img
        src={`data:${association.logoContentType};base64,${association.logo}`}
        alt={`Logo de ${association.nom}`}
        className="size-11 shrink-0 rounded-full border border-slate-100 bg-white object-contain p-1"
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className="grid size-11 shrink-0 place-items-center rounded-full bg-blue-50 text-blue-600"
    >
      <AssociationIcon />
    </span>
  );
}

function FooterMessage({ icon, title }: { icon: ReactNode; title: string }) {
  return (
    <div className="flex items-center justify-center gap-3 text-left sm:flex-col sm:gap-2 sm:text-center">
      <span className="grid size-10 place-items-center rounded-full bg-white text-blue-600 shadow-sm">
        {icon}
      </span>
      <span className="max-w-48 text-xs font-semibold text-slate-600">
        {title}
      </span>
    </div>
  );
}

function getAdminError(error: unknown) {
  if (axios.isAxiosError<{ detail?: string }>(error)) {
    return (
      error.response?.data?.detail ??
      "Impossible de charger les associations. Réessayez."
    );
  }
  return "Une erreur est survenue. Réessayez.";
}

function HeroShieldIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 52" className="h-full w-full">
      <path
        fill="currentColor"
        d="M24 2 45 9v15c0 12-8 21-21 26C11 45 3 36 3 24V9L24 2Z"
      />
      <path
        fill="none"
        stroke="white"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m15 25 6 6 12-13"
      />
    </svg>
  );
}

function ShieldCheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-7"
    >
      <path d="M12 3 20 6v5c0 5.2-3.4 8.5-8 10-4.6-1.5-8-4.8-8-10V6l8-3Z" />
      <path d="m8.5 12 2.2 2.2 4.8-5" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-blue-500"
    >
      <circle cx="10.8" cy="10.8" r="6.8" />
      <path d="m16 16 4 4" />
    </svg>
  );
}

function SortIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className="size-4 shrink-0 text-blue-600"
    >
      <path d="M5 3v13m0 0-3-3m3 3 3-3M15 17V4m0 0-3 3m3-3 3 3" />
    </svg>
  );
}

function RefreshIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5"
    >
      <path d="M20 11a8 8 0 0 0-14-5L4 8" />
      <path d="M4 4v4h4M4 13a8 8 0 0 0 14 5l2-2" />
      <path d="M20 20v-4h-4" />
    </svg>
  );
}

function AssociationIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-6"
    >
      <path d="M4 21V4h11v17M15 9h5v12M2 21h20M8 8h3m-3 4h3m-3 4h3m8-3h1" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      className="size-4 text-blue-600"
    >
      <path d="M13 6.5c0 4-5 8-5 8s-5-4-5-8a5 5 0 1 1 10 0Z" />
      <circle cx="8" cy="6.5" r="1.5" />
    </svg>
  );
}

function StatusIcon({ status }: { status: AssociationStatus }) {
  if (status === "EN_ATTENTE")
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="size-3.5"
      >
        <circle cx="8" cy="8" r="6" />
        <path d="M8 4.5V8l2.2 1.5" />
      </svg>
    );
  if (status === "VALIDEE") return <CheckIcon />;
  return <CloseIcon />;
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-3.5"
    >
      <path d="m3 8 3.2 3.2L13 4.5" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className="size-3.5"
    >
      <path d="m4 4 8 8m0-8-8 8" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5"
    >
      <path d="M20.8 8.8c0 5-8.8 10.2-8.8 10.2S3.2 13.8 3.2 8.8A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 8.8 2.6Z" />
    </svg>
  );
}

function PeopleIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5"
    >
      <circle cx="9" cy="8" r="3" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M3 20c0-3.2 2.4-5.5 6-5.5s6 2.3 6 5.5m1-5c3.1 0 5 1.8 5 4.5" />
    </svg>
  );
}
