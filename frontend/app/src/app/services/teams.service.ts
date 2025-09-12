import {effect, inject, Injectable, signal} from '@angular/core';
import {StorageChange, StorageGetItem, StorageService} from './storage-service';

type Team = {
  name : string;
  score : number;
}

@Injectable({
  providedIn: 'root'
})
export class TeamsService {
  private storageService = inject(StorageService)

  constructor() {
    StorageService.storageChange$.subscribe(value => {if (value.key == 'teams') {
      this.teams.set(JSON.parse(value.value))
    }})
  }

  teams = signal(
    this.getTeams()
  );

  getTeams() : Team[] {
    return JSON.parse(this.storageService.getStorageItem({
      storageArea: 'sessionStorage',
      key: 'teams'
    })!) as Team[]
  }

  setTeams(newTeams : Team[]) {
    this.storageService.setStorageItem({
      storageArea: 'sessionStorage',
      key: 'teams',
      value: JSON.stringify(newTeams)
    })
  }

  addTeam(teamName : string, initialScore = 0) {
    if (!this.teamExists(teamName)) {
      let newTeams = Object.assign({}, this.getTeams())
      newTeams.push({
        name: teamName,
        score: initialScore
      })
    }
  }

  changeTeamScore(teamName : string, score = 1) {
    if (this.teamExists(teamName)) {
      this.getTeam(teamName)!.score += score
    }
  }

  removeTeam(teamName : string) {
    if (this.teamExists(teamName)) {
      let newTeams = Object.assign({}, this.getTeams())
      newTeams.splice(newTeams.indexOf(newTeams.find(value => {return value.name == teamName})!), 1)
    }
  }

  getTeam(teamName : string) {
    for (const team of this.getTeams()) {
      if (team.name == teamName) {
        return team
      }
    }
    return null
  }

  teamExists(teamName : string) {
    return this.getTeams().map(team => team.name).includes(teamName)
  }

}
