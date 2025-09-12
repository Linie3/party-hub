export interface GameConfigModel {

  resolutionWidthToHeight: number, // Used to determine size of game window
  backgroundColor?: string, // Used to fit sidebar styles
  allowedTeamConfigurations: [
    [
      {
        teamNumMin?: number,
        teamNumMax?: number,
        inputsPerTeamMin: number,
        inputsPerTeamMax: number,
        equalInputCount?: boolean
      }
    ]
  ]
}
