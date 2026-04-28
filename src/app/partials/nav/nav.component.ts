import { Component } from '@angular/core';
import { ContentService } from 'src/app/services/content.service';

@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.scss']
})
export class NavComponent {

  content: any;
  
  constructor(private contentService: ContentService) {}
  
  ngOnInit() {
    this.contentService.getContent().subscribe(data => {
      this.content = data;
    });
  }

}
