export type QualityTier = 'low' | 'high'

export type SceneQuality = {
  tier: QualityTier
  dpr: [number, number]
  transmission: number
  dof: boolean
  antialias: boolean
}
