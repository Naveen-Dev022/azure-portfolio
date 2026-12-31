import { Component } from '@angular/core';
import { AppInsightsService } from '../../core/app-insights.service';
import { environment } from '../../../environments/environment';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  constructor(private appInsights: AppInsightsService) {}
  readonly resumeUrl = environment.resumeLink;

  ngOnInit(): void {
    this.appInsights.logPageView('Home Page');
  }
  downloadResume(): void {
    const link = document.createElement('a');
    link.href = this.resumeUrl;
    link.download = 'Naveen_Resume.pdf';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    this.appInsights.logEvent('Resume Downloaded');
  }
}
