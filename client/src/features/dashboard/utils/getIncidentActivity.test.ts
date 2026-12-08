import { describe, it, expect } from "vitest";
import { getIncidentActivity } from "./getIncidentActivity";
import type { Incident } from "../../../types/incident";

function createTestIncident(overrides: Partial<Incident> = {}): Incident {
  return {
    id: "INC-1003",
    title: "Printer connection failure",
    description:
      "The finance department printer is not reachable from employee workstations.",
    priority: "low",
    category: "hardware",
    status: "open",
    reporterId: "USR-002",
    assigneeId: "USR-004",
    teamId: "TEAM-002",
    createdAt: "2026-12-04T14:00:00Z",
    updatedAt: "2026-12-06T14:20:00Z",
    resolvedAt: null,
    ...overrides,
  };
}

describe("getIncidentActivity", () => {
  it("returns seven days with zero counts when no incidents exist", () => {
    // Arrange
    const incidents: Incident[] = [];
    const todayKey = "2026-12-08";

    // Act
    const result = getIncidentActivity(incidents, todayKey);

    // Assert
    expect(result).toMatchObject(Array(7).fill({ reported: 0, resolved: 0 }));

    expect(result[0].date).toBe("2026-12-02");
    expect(result[6].date).toBe("2026-12-08");
  });
  it("counts reported and resolved activity on their respective dates", () => {
    // Arrange
    const incidents: Incident[] = [
      createTestIncident({
        createdAt: "2026-12-04T14:00:00Z",
        resolvedAt: "2026-12-06T14:20:00Z",
        status: "resolved",
      }),
    ];
    const todayKey = "2026-12-08";

    // Act
    const result = getIncidentActivity(incidents, todayKey);

    // Assert
    const byDate = new Map(result.map((day) => [day.date, day]));

    expect(result).toHaveLength(7);
    expect(byDate.get("2026-12-04")).toMatchObject({
      reported: 1,
      resolved: 0,
    });
    expect(byDate.get("2026-12-06")).toMatchObject({
      reported: 0,
      resolved: 1,
    });

    const otherDays = result.filter(
      (day) => day.date !== "2026-12-04" && day.date !== "2026-12-06",
    );
    expect(otherDays).toHaveLength(5);
    expect(
      otherDays.every((day) => day.reported === 0 && day.resolved === 0),
    ).toBe(true);
  });
  it("counts resolutions within the window even when reported earlier", () => {
    // Arrange
    const incidents: Incident[] = [
      createTestIncident({
        createdAt: "2026-11-25T14:00:00Z",
        resolvedAt: "2026-12-06T14:20:00Z",
        status: "resolved",
      }),
    ];
    const todayKey = "2026-12-08";

    // Act
    const result = getIncidentActivity(incidents, todayKey);

    // Assert
    const byDate = new Map(result.map((day) => [day.date, day]));

    expect(result).toHaveLength(7);
    expect(byDate.get("2026-12-06")).toMatchObject({
      reported: 0,
      resolved: 1,
    });

    const otherDays = result.filter((day) => day.date !== "2026-12-06");
    expect(otherDays).toHaveLength(6);
    expect(
      otherDays.every((day) => day.reported === 0 && day.resolved === 0),
    ).toBe(true);
  });
  it("counts creations and resolutions with multiple incidents on the same day", () => {
    // Arrange
    const incidents: Incident[] = [
      createTestIncident({
        id: "INC-001",
        createdAt: "2026-12-04T14:00:00Z",
        resolvedAt: "2026-12-06T14:20:00Z",
        status: "resolved",
      }),
      createTestIncident({
        id: "INC-002",
        createdAt: "2026-12-04T14:00:00Z",
        resolvedAt: "2026-12-06T14:20:00Z",
        status: "resolved",
      }),
      createTestIncident({
        id: "INC-003",
        createdAt: "2026-12-04T14:00:00Z",
      }),
    ];
    const todayKey = "2026-12-08";

    // Act
    const result = getIncidentActivity(incidents, todayKey);

    // Assert
    const byDate = new Map(result.map((day) => [day.date, day]));

    expect(result).toHaveLength(7);
    expect(byDate.get("2026-12-04")).toMatchObject({
      reported: 3,
      resolved: 0,
    });
    expect(byDate.get("2026-12-06")).toMatchObject({
      reported: 0,
      resolved: 2,
    });

    const otherDays = result.filter(
      (day) => day.date !== "2026-12-04" && day.date !== "2026-12-06",
    );
    expect(otherDays).toHaveLength(5);
    expect(
      otherDays.every((day) => day.reported === 0 && day.resolved === 0),
    ).toBe(true);
  });
  it("ignores invalid and missing timestamps", () => {
    // Arrange
    const incidents: Incident[] = [
      createTestIncident({
        id: "INC-001",
        createdAt: "2026-12-04T14:00:00Z",
        status: "resolved",
      }),
      createTestIncident({
        id: "INC-002",
        createdAt: "invalid-date",
      }),
      createTestIncident({
        id: "INC-003",
        createdAt: "2026-12-04T14:00:00Z",
        resolvedAt: "Invalid-date",
        status: "resolved",
      }),
    ];
    const todayKey = "2026-12-08";

    // Act
    const result = getIncidentActivity(incidents, todayKey);

    // Assert
    const byDate = new Map(result.map((day) => [day.date, day]));

    expect(result).toHaveLength(7);
    expect(byDate.get("2026-12-04")).toMatchObject({
      reported: 2,
      resolved: 0,
    });

    const otherDays = result.filter(
      (day) => day.date !== "2026-12-04",
    );
    expect(otherDays).toHaveLength(6);
    expect(
      otherDays.every((day) => day.reported === 0 && day.resolved === 0),
    ).toBe(true);
  });
  it("ignores activity on future calendar dates", () => {
    // Arrange
    const incidents: Incident[] = [
      createTestIncident({
        id: "INC-001",
        createdAt: "2026-12-10T14:00:00Z",
      }),
      createTestIncident({
        id: "INC-002",
        createdAt: "2026-12-04T14:00:00Z",
        resolvedAt: "2026-12-10T14:00:00Z",
        status: "resolved",
      }),
    ];
    const todayKey = "2026-12-08";

    // Act
    const result = getIncidentActivity(incidents, todayKey);

    // Assert
    const byDate = new Map(result.map((day) => [day.date, day]));

    expect(result).toHaveLength(7);
    expect(byDate.get("2026-12-04")).toMatchObject({
      reported: 1,
      resolved: 0,
    });

    const otherDays = result.filter(
      (day) => day.date !== "2026-12-04",
    );
    expect(otherDays).toHaveLength(6);
    expect(
      otherDays.every((day) => day.reported === 0 && day.resolved === 0),
    ).toBe(true);
  });
  it("generates consecutive dates across month and year boundaries", () => {
    // Arrange
    const incidents: Incident[] = [];
    const todayKey = "2027-01-03";

    // Act
    const result = getIncidentActivity(incidents, todayKey);

    // Assert
    expect(result).toMatchObject(Array(7).fill({ reported: 0, resolved: 0 }));

    expect(result.map((day) => day.date)).toEqual([
      "2026-12-28",
      "2026-12-29",
      "2026-12-30",
      "2026-12-31",
      "2027-01-01",
      "2027-01-02",
      "2027-01-03",
    ]);
  });
  it("returns independent results without mutating input incidents", () => {
    // Arrange
    const incidents = [
      createTestIncident({
        status: "resolved",
        resolvedAt: "2026-12-06T14:20:00Z",
      }),
    ];

    const todayKey = "2026-12-08";
    const originalIncidents = structuredClone(incidents);

    const result1 = getIncidentActivity(incidents, todayKey);
    const result2 = getIncidentActivity(incidents, todayKey);

    expect(result1).toEqual(result2);

    expect(result1).not.toBe(result2);

    expect(result1[0]).not.toBe(result2[0]);

    expect(incidents).toEqual(originalIncidents);
  });
});
