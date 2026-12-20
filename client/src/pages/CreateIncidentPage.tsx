import { useState, type SubmitEvent } from "react";
import { useNavigate } from "react-router";
import { useIncidents } from "../features/incidents/hooks/useIncidents";
import type { CreateIncidentRequest } from "../types/incident";
import { Button } from "../components/ui/Button";
import { Card, CardContent } from "../components/ui/Card";

export default function CreateIncidentPage() {
  const navigate = useNavigate();
  const { createIncident, isLoading } = useIncidents();

  const [form, setForm] = useState<CreateIncidentRequest>({
    title: "",
    description: "",
    priority: "medium",
    category: "hardware",
    reporterId: "USR-001",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function updateField<K extends keyof CreateIncidentRequest>(
    key: K,
    value: CreateIncidentRequest[K],
  ) {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting || isLoading) return;

    if (!form.title.trim() || !form.description.trim()) {
      setError("Title and description are required.");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      await createIncident({
        ...form,
        title: form.title.trim(),
        description: form.description.trim(),
      });

      void navigate("/incidents");
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Failed to create incident.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  const fieldClassName =
    "w-full rounded-md border border-slate-300 bg-white px-3 py-2 " +
    "text-sm text-slate-900 focus-visible:outline-2 " +
    "focus-visible:outline-blue-600";

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">New incident</h1>

        <p className="mt-1 text-sm text-slate-600">
          Report an issue for your team to investigate.
        </p>
      </div>

      <Card>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <fieldset disabled={isSubmitting} className="space-y-5">
              <label className="block space-y-1">
                <span className="text-sm font-medium">Title</span>

                <input
                  type="text"
                  value={form.title}
                  onChange={(event) => updateField("title", event.target.value)}
                  placeholder="Brief summary of the issue"
                  required
                  className={fieldClassName}
                />
              </label>

              <label className="block space-y-1">
                <span className="text-sm font-medium">Description</span>

                <textarea
                  value={form.description}
                  onChange={(event) =>
                    updateField("description", event.target.value)
                  }
                  placeholder="Describe the issue in detail..."
                  rows={5}
                  required
                  className={fieldClassName}
                />
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block space-y-1">
                  <span className="text-sm font-medium">Priority</span>

                  <select
                    value={form.priority}
                    onChange={(event) =>
                      updateField(
                        "priority",
                        event.target.value as CreateIncidentRequest["priority"],
                      )
                    }
                    className={fieldClassName}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-sm font-medium">Category</span>

                  <select
                    value={form.category}
                    onChange={(event) =>
                      updateField(
                        "category",
                        event.target.value as CreateIncidentRequest["category"],
                      )
                    }
                    className={fieldClassName}
                  >
                    <option value="hardware">Hardware</option>
                    <option value="software">Software</option>
                    <option value="network">Network</option>
                    <option value="security">Security</option>
                    <option value="infrastructure">Infrastructure</option>
                    <option value="other">Other</option>
                  </select>
                </label>
              </div>

              {error && (
                <p role="alert" className="text-sm text-red-700">
                  {error}
                </p>
              )}

              <div className="flex justify-end gap-3 border-t border-slate-200 pt-5">
                <Button
                  variant="secondary"
                  onClick={() => void navigate("/incidents")}
                >
                  Cancel
                </Button>

                <Button type="submit" disabled={isLoading || isSubmitting}>
                  {isSubmitting ? "Creating..." : "Create incident"}
                </Button>
              </div>
            </fieldset>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
