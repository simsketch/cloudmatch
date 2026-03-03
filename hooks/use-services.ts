"use client";

import { useMemo, useCallback } from "react";
import { services } from "@/data/services";
import { shuffle } from "@/lib/utils";
import type { Category, Difficulty, Direction, ServiceMapping } from "@/types";

interface UseServicesOptions {
  categories?: Category[];
  difficulty?: Difficulty;
  direction?: Direction;
  shuffled?: boolean;
  limit?: number;
}

export function useServices(options: UseServicesOptions = {}) {
  const {
    categories,
    difficulty,
    direction = "aws-to-gcp",
    shuffled = false,
    limit,
  } = options;

  const filtered = useMemo(() => {
    let result = [...services];

    if (categories && categories.length > 0) {
      result = result.filter((s) => categories.includes(s.category));
    }

    if (difficulty === "beginner") {
      result = result.filter((s) => s.difficulty === "beginner");
    }
    // "advanced" shows everything

    if (shuffled) {
      result = shuffle(result);
    }

    if (limit) {
      result = result.slice(0, limit);
    }

    return result;
  }, [categories, difficulty, shuffled, limit]);

  const getSourceName = useCallback(
    (service: ServiceMapping) =>
      direction === "aws-to-gcp" ? service.aws.name : service.gcp.name,
    [direction]
  );

  const getTargetName = useCallback(
    (service: ServiceMapping) =>
      direction === "aws-to-gcp" ? service.gcp.name : service.aws.name,
    [direction]
  );

  const getSourceDescription = useCallback(
    (service: ServiceMapping) =>
      direction === "aws-to-gcp" ? service.aws.description : service.gcp.description,
    [direction]
  );

  const getTargetDescription = useCallback(
    (service: ServiceMapping) =>
      direction === "aws-to-gcp" ? service.gcp.description : service.aws.description,
    [direction]
  );

  const sourceProvider = direction === "aws-to-gcp" ? "AWS" : "GCP";
  const targetProvider = direction === "aws-to-gcp" ? "GCP" : "AWS";

  return {
    services: filtered,
    totalCount: services.length,
    getSourceName,
    getTargetName,
    getSourceDescription,
    getTargetDescription,
    sourceProvider,
    targetProvider,
  };
}
