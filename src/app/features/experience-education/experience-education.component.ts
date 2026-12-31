import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-experience',
  imports: [CommonModule],
  templateUrl: './experience-education.component.html',
  styleUrl: './experience-education.component.css',
})
export class ExperienceEducationComponent {
  experienceYears: number = 0;
  private targetYears: number = 0;

  ngAfterViewInit() {
    this.calculateExperience();
    this.observeSection();
  }

  calculateExperience() {
    const startDate = new Date(2021, 3, 1); // Apr 2021
    const now = new Date();
    let years = now.getFullYear() - startDate.getFullYear();
    if (
      now.getMonth() < startDate.getMonth() ||
      (now.getMonth() === startDate.getMonth() && now.getDate() < startDate.getDate())
    ) {
      years--;
    }
    this.targetYears = Math.max(0, years);
  }

  startCounter() {
    let current = 0;
    const interval = setInterval(() => {
      if (current < this.targetYears) {
        current++;
        this.experienceYears = current;
      } else {
        clearInterval(interval);
      }
    }, 300);
  }

  observeSection() {
    const section = document.querySelector('.premium-timeline');
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        this.startCounter();
        observer.disconnect();
      }
    });
    if (section) observer.observe(section);
  }

  timeline = [
    {
      type: 'experience',
      icon: '💼',
      title: 'Senior Software Engineer',
      company: 'HCLTech, Chennai',
      duration: 'Jan 2025 – Present',
    },
    {
      type: 'experience',
      icon: '💼',
      title: 'Software Engineer',
      company: 'HCLTech, Chennai',
      duration: 'Jan 2022 – Dec 2024',
    },
    {
      type: 'experience',
      icon: '💼',
      title: 'Support Engineer',
      company: 'Kovai Systems India Private Limited, Chennai',
      duration: 'Apr 2021 – Jan 2022',
    },
    {
      type: 'experience',
      icon: '💼',
      title: 'Software Engineer Intern',
      company: 'Kovai Systems India Private Limited, Chennai',
      duration: 'Dec 2019 – Apr 2021',
    },
  ];
}
