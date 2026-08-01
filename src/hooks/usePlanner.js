import { useMemo } from "react";
import { countries } from "../data/countries";

export function usePlanner(criteria) {
  return useMemo(() => {
    const interests = criteria?.interests || [];
    return countries
      .map((country) => {
        const seasonMatch = criteria?.season ? country.seasons.includes(criteria.season) : true;
        const budgetMatch =
          !criteria?.budget ||
          (criteria.budget === "Budget" && country.dailyBudget <= 95) ||
          (criteria.budget === "Mid-range" && country.dailyBudget <= 135) ||
          criteria.budget === country.budgetLevel;
        const interestScore = interests.filter((interest) => country.tags.join(" ").toLowerCase().includes(interest.toLowerCase())).length;
        const score = (seasonMatch ? 35 : 0) + (budgetMatch ? 30 : 0) + interestScore * 15 + Math.round(country.safetyScore / 10);
        return { ...country, matchScore: Math.min(score, 99) };
      })
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 4);
  }, [criteria]);
}
