import { CommonModule } from '@angular/common';
import { httpResource } from '@angular/common/http';
import { Component } from '@angular/core';
import { Result } from '../models/anime';

@Component({
  selector: 'app-http-resource',
  imports: [CommonModule],
  template: `
    <h1>httpResource</h1>
    <h2>Anime List Japan Winter 2026</h2>
    @if (animeList.hasValue()) {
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
          @for (anime of animeList.value().data; track anime.title) {
            <tr>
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
          }
        </tbody>
      </table>
    }
    @if (animeList.isLoading()) {
      Loading...
    }
  `,
  styles: `
    img {
      height: 250px;
    }
  `,
})
export class HttpResource {
  animeList = httpResource<Result>(() => 'https://api.jikan.moe/v4/seasons/2026/winter?sfw');
}
