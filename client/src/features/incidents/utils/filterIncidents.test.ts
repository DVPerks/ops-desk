import { describe, it, expect } from "vitest";
import type { IncidentFilterValues } from "../types/filters";
import { filterIncidents } from "./filterIncidents";
import type { Incident } from "../../../types/incident";
import { createTestIncident } from "../../../test/factories/createTestIncident";

const defaultFilters: IncidentFilterValues = {
  search: "",
  status: "all",
  priority: "all",
  category: "all",
};

describe("filterIncidents", () => {
  it("Returns all incidents with default filters", () => {
    // Arrange
    const incidents = [
      createTestIncident({ id: "INC-1001" }),
      createTestIncident({ id: "INC-1002" }),
    ];

    // Act
    const result = filterIncidents(incidents, defaultFilters);

    // Assert
    expect(result).toEqual(incidents);
  });
  it("returns an empty array when no incidents exist", () => {
    // Arrange
    const incidents: Incident[] = [];
    // Act
    const result = filterIncidents(incidents, defaultFilters);

    // Assert
    expect(result).toEqual([]);

  });
  it("returns only incidents matching the search query by title", () => {
    // Arrange
    const incidents = [
      createTestIncident({
        id: "INC-1001",
        title: "Broken Printer",
        description: "Device stopped working.",
      }),
      createTestIncident({
        id: "INC-1002",
        title: "Network Unavailable",
        description: "Employees cannot access the network.",
      }),
      createTestIncident({
        id: "INC-1003",
        title: "Out of Printer Ink",
        description: "Cartridge needs replacement.",
      }),
    ];
    const filters = {
      ...defaultFilters,
      search: "PRINTER",
    };

    // Act
    const result = filterIncidents(incidents, filters);

    // Assert
    expect(result.map((incident) => incident.id)).toEqual([
      "INC-1001",
      "INC-1003",
    ]);
  });
  it("returns only incidents matching the search query by description", () => {
    // Arrange
    const incidents = [
      createTestIncident({
        id: "INC-1001",
        title: "Broken Printer",
        description: "Device stopped working.",
      }),
      createTestIncident({
        id: "INC-1002",
        title: "Network Unavailable",
        description: "Employees cannot access the network.",
      }),
      createTestIncident({
        id: "INC-1003",
        title: "Out of Printer Ink",
        description: "Cartridge needs replacement.",
      }),
    ];
    const filters = {
      ...defaultFilters,
      search: "Cartridge",
    };

    // Act
    const result = filterIncidents(incidents, filters);

    // Assert
    expect(result.map((incident) => incident.id)).toEqual([
      "INC-1003",
    ]);
  });
  it("returns only incidents matching the search query ignoring surrounding white space", () => {
    // Arrange
    const incidents = [
      createTestIncident({
        id: "INC-1001",
        title: "Broken Printer",
        description: "Device stopped working.",
      }),
      createTestIncident({
        id: "INC-1002",
        title: "Network Unavailable",
        description: "Employees cannot access the network.",
      }),
      createTestIncident({
        id: "INC-1003",
        title: "Out of Printer Ink",
        description: "Cartridge needs replacement.",
      }),
    ];
    const filters = {
      ...defaultFilters,
      search: "   printer   ",
    };

    // Act
    const result = filterIncidents(incidents, filters);

    // Assert
    expect(result.map((incident) => incident.id)).toEqual([
      "INC-1001",
      "INC-1003",
    ]);
  });
  it("returns only incidents matching the search query only by id", () => {
    // Arrange
    const incidents = [
      createTestIncident({
        id: "INC-1001",
        title: "Broken Printer",
        description: "Device stopped working.",
      }),
      createTestIncident({
        id: "INC-1002",
        title: "Network Unavailable",
        description: "Employees cannot access the network.",
      }),
      createTestIncident({
        id: "INC-1003",
        title: "Out of Printer Ink",
        description: "Cartridge needs replacement.",
      }),
    ];
    const filters = {
      ...defaultFilters,
      search: "inc-1001",
    };

    // Act
    const result = filterIncidents(incidents, filters);

    // Assert
    expect(result.map((incident) => incident.id)).toEqual([
      "INC-1001",
    ]);
  });
  it("returns only incidents matching the search query only by assignee id", () => {
    // Arrange
    const incidents = [
      createTestIncident({
        id: "INC-1001",
        title: "Broken Printer",
        description: "Device stopped working.",
        assigneeId: "USR-001",
      }),
      createTestIncident({
        id: "INC-1002",
        title: "Network Unavailable",
        description: "Employees cannot access the network.",
        assigneeId: "USR-002",
      }),
      createTestIncident({
        id: "INC-1003",
        title: "Out of Printer Ink",
        description: "Cartridge needs replacement.",
        assigneeId: null,
      }),
    ];
    const filters = {
      ...defaultFilters,
      search: "usr-002",
    };

    // Act
    const result = filterIncidents(incidents, filters);

    // Assert
    expect(result.map((incident) => incident.id)).toEqual([
      "INC-1002",
    ]);
  });
  
  it("returns only incidents matching the selected status", () => {
    // Arrange
    const incidents = [
      createTestIncident({
        id: "INC-1001",
        status: "assigned"
      }),
      createTestIncident({
        id: "INC-1002",
        status: "assigned"
      }),
      createTestIncident({
        id: "INC-1003",
        status: "closed"
      }),
      createTestIncident({
        id: "INC-1004",
        status: "open"
      }),
      createTestIncident({
        id: "INC-1005",
        status: "in-progress"
      }),
    ];
    const filters: IncidentFilterValues = {
      ...defaultFilters,
      status: "assigned",
    };

    // Act
    const result = filterIncidents(incidents, filters);

    // Assert
    expect(result.map((incident) => incident.id)).toEqual([
      "INC-1001",
      "INC-1002",
    ]);
  });
});
