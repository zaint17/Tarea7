import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-my-task',
  standalone: true,
  imports: [
    CommonModule, 
    RouterModule],
  templateUrl: './my-task.html',
  styleUrls: ['./my-task.scss']
})
export class MyTaskComponent {

  recommended = [
    { icon: "🏠", label: "Home Help" },
    { icon: "📅", label: "Plan an event" },
    { icon: "📦", label: "Return a package" },
    { icon: "🎁", label: "Send a gift" },
    { icon: "👩‍⚕️", label: "Schedule an appointment" },
    { icon: "🛂", label: "Get a passport" },
    { icon: "🎡", label: "Find a kids activity" },
    { icon: "✈️", label: "Plan a trip" },
  ];

  todo = [
    {
      title: "Schedule Me An Appointment With My Endocrine...",
      category: "Appointment",
      comments: 12,
      files: 21,
      status: "In Review",
      priority: "High",
      daysLeft: 15,
      progress: 0
    },
    {
      title: "Track Medicine Delivery",
      category: "Tracking",
      comments: 4,
      files: 32,
      status: "Drafts",
      priority: "Medium",
      daysLeft: 12,
      progress: 0
    }
  ];

  projects = [
    {
      title: "Plan An Event",
      category: "Planning",
      comments: 11,
      files: 8,
      status: "In Progress",
      priority: "Mid",
      daysLeft: 32,
      progress: 26
    },
    {
      title: "Return A Package",
      category: "Delivery",
      comments: 7,
      files: 12,
      status: "In Progress",
      priority: "Medium",
      daysLeft: 4,
      progress: 74
    },
    {
      title: "Get A Passport",
      category: "Personal Help",
      comments: 4,
      files: 16,
      status: "Input Needed",
      priority: "Low",
      daysLeft: 22,
      progress: 38
    }
  ];

}
