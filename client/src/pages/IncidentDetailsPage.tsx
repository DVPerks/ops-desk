import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { ArrowLeft, CheckCircle, FileText, Clock, Trash2 } from "lucide-react";

import { useIncidents } from "../features/incidents/hooks/useIncidents";
import { PriorityBadge } from "../features/incidents/components/PriorityBadge";
import { StatusBadge } from "../features/incidents/components/StatusBadge";
import { Button } from "../components/ui/Button";
import { Card, CardHeader, CardContent } from "../components/ui/Card";
import { Modal } from "../components/ui/Modal";

function formatTimestamp(value?: string | null): string {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Unavailable";
  }

  return date.toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default function IncidentDetailsPage() {
  const { incidentId } = useParams();
  const navigate = useNavigate();

  const { incidents, isLoading, error, resolveIncident, deleteIncident } =
    useIncidents();

  const [pendingAction, setPendingAction] = useState<
    "resolve" | "delete" | null
  >(null);

  const [actionError, setActionError] = useState<string | null>(null);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const [deleteError, setDeleteError] = useState<string | null>(null);

  const incident = incidents.find((incident) => incident.id === incidentId);

  // Resolve incident
  async function handleResolve(id: string) {
    if (pendingAction !== null) return;

    setPendingAction("resolve");
    setActionError(null);

    try {
      await resolveIncident(id);
    } catch (error) {
      setActionError(
        error instanceof Error ? error.message : "Failed to resolve incident.",
      );
    } finally {
      setPendingAction(null);
    }
  }

  // Open the delete confirmation modal
  function openDeleteModal() {
    setDeleteError(null);
    setIsDeleteModalOpen(true);
  }

  // Delete incident
  async function handleDelete(id: string) {
    if (pendingAction !== null) return;

    setPendingAction("delete");
    setDeleteError(null);

    try {
      await deleteIncident(id);

      setIsDeleteModalOpen(false);
      void navigate("/incidents");
    } catch (error) {
      setDeleteError(
        error instanceof Error ? error.message : "Failed to delete incident.",
      );
    } finally {
      setPendingAction(null);
    }
  }

  // Loading state
  if (isLoading) {
    return <p role="status">Loading incident...</p>;
  }

  // API error state
  if (error) {
    return (
      <p role="alert" className="text-red-700">
        {error}
      </p>
    );
  }

  // Incident not found
  if (!incident) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">Incident not found</h1>

        <Link to="/incidents" className="text-blue-600 hover:underline">
          Return to incidents
        </Link>
      </div>
    );
  }

  const isCompleted =
    incident.status === "resolved" || incident.status === "closed";

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Back navigation */}
      <Link
        to="/incidents"
        className="inline-flex items-center gap-2 text-sm
          font-medium text-slate-600 hover:text-blue-600
          focus-visible:outline-2 focus-visible:outline-blue-600"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Back to incidents
      </Link>

      {/* Incident header */}
      <header>
        <Card>
          <CardContent>
            <div
              className="flex flex-col gap-5
                sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="rounded-md bg-slate-100 px-2 py-1
                      font-mono text-xs font-medium text-slate-600"
                  >
                    {incident.id}
                  </span>

                  <PriorityBadge priority={incident.priority} />
                  <StatusBadge status={incident.status} />
                </div>

                <h1
                  className="wrap-break-words text-2xl font-bold
                    tracking-tight text-slate-900"
                >
                  {incident.title}
                </h1>
              </div>

              <Button
                disabled={pendingAction !== null || isCompleted}
                onClick={() => void handleResolve(incident.id)}
                className="shrink-0"
              >
                <CheckCircle size={18} aria-hidden="true" />

                {pendingAction === "resolve"
                  ? "Resolving..."
                  : isCompleted
                    ? "Completed"
                    : "Resolve incident"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </header>

      {/* Resolution error */}
      {actionError && (
        <div
          role="alert"
          className="rounded-lg border border-red-200
            bg-red-50 p-4 text-sm text-red-700"
        >
          {actionError}
        </div>
      )}

      {/* Main page layout */}
      <div className="grid items-start gap-6 lg:grid-cols-3">
        {/* Main content */}
        <div className="min-w-0 space-y-6 lg:col-span-2">
          {/* Description card */}
          <Card>
            <CardHeader>
              <FileText
                size={18}
                className="text-slate-500"
                aria-hidden="true"
              />

              <h2 className="font-semibold text-slate-900">Description</h2>
            </CardHeader>

            <CardContent className="min-h-32">
              <p
                className="whitespace-pre-wrap wrap-break-words
                  text-sm leading-relaxed text-slate-700"
              >
                {incident.description}
              </p>
            </CardContent>
          </Card>

          {/* Timestamps card */}
          <Card>
            <CardHeader>
              <Clock size={18} className="text-slate-500" aria-hidden="true" />

              <h2 className="font-semibold text-slate-900">Timestamps</h2>
            </CardHeader>

            <CardContent>
              <dl className="grid gap-5 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-medium text-slate-500">
                    Created
                  </dt>

                  <dd className="mt-1 text-sm font-medium text-slate-900">
                    {formatTimestamp(incident.createdAt)}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium text-slate-500">
                    Last updated
                  </dt>

                  <dd className="mt-1 text-sm font-medium text-slate-900">
                    {formatTimestamp(incident.updatedAt)}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium text-slate-500">
                    Resolved
                  </dt>

                  <dd className="mt-1 text-sm text-slate-700">
                    {incident.resolvedAt
                      ? formatTimestamp(incident.resolvedAt)
                      : "Not resolved"}
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>
        </div>

        {/* Metadata sidebar */}
        <aside className="min-w-0 space-y-6">
          {/* Incident details card */}
          <Card>
            <CardHeader>
              <h2 className="font-semibold text-slate-900">Incident details</h2>
            </CardHeader>

            <CardContent>
              <dl className="divide-y divide-slate-100">
                <div className="pb-4">
                  <dt className="text-xs font-medium text-slate-500">
                    Category
                  </dt>

                  <dd
                    className="mt-1 text-sm font-medium
                      capitalize text-slate-900"
                  >
                    {incident.category}
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="text-xs font-medium text-slate-500">
                    Assignee
                  </dt>

                  <dd className="mt-1 text-sm text-slate-700">
                    {incident.assigneeId ?? "Unassigned"}
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="text-xs font-medium text-slate-500">Team</dt>

                  <dd className="mt-1 text-sm text-slate-700">
                    {incident.teamId ?? "Unassigned"}
                  </dd>
                </div>

                <div className="pt-4">
                  <dt className="text-xs font-medium text-slate-500">
                    Reporter
                  </dt>

                  <dd className="mt-1 text-sm text-slate-700">
                    {incident.reporterId}
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>

          {/* Destructive action card */}
          <Card>
            <CardContent className="space-y-3">
              <p className="text-sm text-slate-600">
                Permanently remove this incident.
              </p>

              <Button
                variant="danger"
                disabled={pendingAction !== null}
                onClick={openDeleteModal}
                className="w-full"
              >
                <Trash2 size={16} aria-hidden="true" />
                Delete incident
              </Button>
            </CardContent>
          </Card>
        </aside>
      </div>

      {/* Delete confirmation modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        title="Delete incident?"
        onClose={() => setIsDeleteModalOpen(false)}
        isDismissible={pendingAction !== "delete"}
      >
        <p className="text-sm leading-relaxed text-slate-600">
          Are you sure you want to delete{" "}
          <span className="font-semibold text-slate-900">{incident.id}</span>?
          This action cannot be undone.
        </p>

        {deleteError && (
          <p role="alert" className="mt-4 text-sm text-red-700">
            {deleteError}
          </p>
        )}

        <div className="mt-6 flex justify-end gap-3">
          <Button
            variant="secondary"
            disabled={pendingAction !== null}
            onClick={() => setIsDeleteModalOpen(false)}
          >
            Cancel
          </Button>

          <Button
            variant="danger"
            disabled={pendingAction !== null}
            onClick={() => void handleDelete(incident.id)}
          >
            {pendingAction === "delete" ? "Deleting..." : "Delete incident"}
          </Button>
        </div>
      </Modal>
    </div>
  );
}