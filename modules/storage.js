import { ENGINEERS_STORAGE_KEY, initialEngineers } from "./data.js";
import { cloneData } from "./utils.js";

export function persistEngineers(engineers) {
  localStorage.setItem(ENGINEERS_STORAGE_KEY, JSON.stringify(engineers));
}

export function loadEngineers() {
  const raw = localStorage.getItem(ENGINEERS_STORAGE_KEY);

  if (!raw) {
    return cloneData(initialEngineers);
  }

  try {
    const parsed = JSON.parse(raw);

    if (isValidEngineerArray(parsed)) {
      return parsed;
    }

    return cloneData(initialEngineers);
  } catch {
    return cloneData(initialEngineers);
  }
}

function isValidEngineerArray(value) {
  if (!Array.isArray(value)) {
    return false;
  }

  return value.every((engineer) => {
    return (
      engineer &&
      Number.isInteger(engineer.id) &&
      typeof engineer.name === "string" &&
      typeof engineer.team === "string" &&
      typeof engineer.currentStatus === "string" &&
      typeof engineer.availableFrom === "string" &&
      typeof engineer.aiExperienceYears === "number" &&
      Array.isArray(engineer.skills) &&
      engineer.skills.every(
        (skill) => skill && typeof skill.name === "string" && typeof skill.level === "number"
      ) &&
      Array.isArray(engineer.certifications) &&
      engineer.certifications.every((cert) => typeof cert === "string") &&
      Array.isArray(engineer.projectHistory) &&
      engineer.projectHistory.every(
        (project) =>
          project &&
          typeof project.client === "string" &&
          typeof project.system === "string" &&
          typeof project.role === "string" &&
          typeof project.period === "string" &&
          typeof project.summary === "string"
      )
    );
  });
}



