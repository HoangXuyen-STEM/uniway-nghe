import { filterApproved } from './approved.js';

export const matchMajors = (userProfile, archetype, context, majors) => {
  // Chỉ tính record approved (lọc chung cho mọi trang — SPEC 6.1).
  const approvedMajors = filterApproved(majors);

  const dominantDims = archetype?.cap_troi || [];

  const scoredMajors = approvedMajors.map(major => {
    let totalWeight = 0;
    let weightedDiffSum = 0;

    ['O', 'C', 'E', 'A', 'S'].forEach(dim => {
      const isDominant = dominantDims.includes(dim);
      const weight = isDominant ? 1.5 : 1.0;
      
      const diff = Math.abs(userProfile[dim] - major.bigFiveProfile[dim]);
      weightedDiffSum += diff * weight;
      totalWeight += weight;
    });

    const averageDiff = weightedDiffSum / totalWeight;
    const matchScore = Math.round(100 - averageDiff);

    return {
      ...major,
      matchScore
    };
  });

  // Sort by score
  scoredMajors.sort((a, b) => b.matchScore - a.matchScore);

  // Apply context priority (+/- 3 point group)
  const userSubjects = context.c_dm || [];
  
  if (userSubjects.length > 0) {
    // Group majors by score ranges of 3 points
    // Then prioritize those that share subjects with the user
    scoredMajors.sort((a, b) => {
      if (Math.abs(a.matchScore - b.matchScore) <= 3) {
        const aHasSubject = a.to_hop_mon.some(s => userSubjects.includes(s));
        const bHasSubject = b.to_hop_mon.some(s => userSubjects.includes(s));
        
        if (aHasSubject && !bHasSubject) return -1;
        if (!aHasSubject && bHasSubject) return 1;
      }
      return b.matchScore - a.matchScore;
    });
  }

  return scoredMajors.slice(0, 6); // Return top 6
};
