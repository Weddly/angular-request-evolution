import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Anime, Result } from '../models/anime';

@Component({
  selector: 'app-http-base',
  imports: [CommonModule],
  template: `
    <h1>HTTP Base with Promise</h1>
    <h2>Anime List Japan Winter 2026</h2>
    <table>
      <thead>
        <tr>
          <th></th>
          <th>Original Title</th>
          <th>English Title</th>
          <th>Episodes</th>
          <th>Airing</th>
          <th>Score</th>
          <th>Link</th>
        </tr>
      </thead>

      <tbody>
        <tr *ngFor="let anime of animeList">
          <td>
            <img [src]="anime.images.jpg.image_url" />
          </td>
          <td>{{ anime.title }}</td>
          <td>{{ anime.title_english }}</td>
          <td>{{ anime.episodes }}</td>
          <td>
            {{ anime.airing ? '✔' : 'x' }}
          </td>
          <td>{{ anime.score }}</td>
          <td><a [href]="anime.url" target="_blank">Details</a></td>
        </tr>
      </tbody>
    </table>
  `,
  styles: `
    img {
      height: 250px;
    }
  `,
})
export class HttpBase implements OnInit {
  URL = 'https://api.jikan.moe/v4/seasons/2026/winter?sfw';
  animeList: Anime[] = [];
  constructor(
    private http: HttpClient,
    private cd: ChangeDetectorRef,
  ) {}

  async ngOnInit() {
    await this.loadAnimes();
  }

  async loadAnimes() {
    try {
      const response = await this.http.get<Result>(this.URL).toPromise();

      if (response) {
        this.animeList = response.data;
        // async operation with router needs to force the detection change
        this.cd.detectChanges();
      }
    } catch (err) {
      console.error(err);
    }
  }
}
