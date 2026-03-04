import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { Subscription } from 'rxjs';
import { Anime, Result } from '../models/anime';

@Component({
  selector: 'app-rxjs-base',
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <h1>RxJS Base with Un/Subscribe</h1>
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
export class RxjsBase implements OnInit, OnDestroy {
  URL = 'https://api.jikan.moe/v4/seasons/2026/winter?sfw';
  animeList: Anime[] = [];
  private subscription: Subscription = new Subscription();
  constructor(
    private http: HttpClient,
    private cd: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.subscription = this.getAnimes().subscribe({
      next: (data) => {
        this.animeList = data.data;
        // Simulate the NgZone
        this.cd.detectChanges();
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  getAnimes() {
    return this.http.get<Result>(this.URL);
  }

  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
}
