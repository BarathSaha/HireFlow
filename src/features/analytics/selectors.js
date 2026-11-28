export function buildFunnelData(candidates) {
  const stages = ['Applied', 'Screening', 'Interview', 'Offer', 'Hired']
  return stages.map((stage) => ({
    stage,
    count: candidates.filter((candidate) => {
      const stageIndex = stages.indexOf(candidate.stage)
      return stage === 'Hired'
        ? candidate.stage === 'Hired'
        : stageIndex >= stages.indexOf(stage)
    }).length,
  }))
}

export function buildSourceData(candidates) {
  const sources = ['Referral', 'LinkedIn', 'Career site', 'Agency']
  return sources.map((source, index) => ({
    source,
    candidates: candidates.filter(
      (_, candidateIndex) => candidateIndex % sources.length === index,
    ).length,
  }))
}

export function buildTimeToHireData(candidates) {
  const months = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov']
  return months.map((month, index) => ({
    month,
    days: 22 + ((index * 7 + candidates.length) % 14),
  }))
}
