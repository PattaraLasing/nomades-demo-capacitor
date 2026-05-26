import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Camera } from '@capacitor/camera';
import { Motion } from '@capacitor/motion';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  protected readonly title = signal('capacitor-demo');
  protected readonly imgUrl = signal<string | undefined>(undefined);
  protected readonly position = signal<{alpha: number, beta: number, gamma: number}>({alpha: 0, beta: 0, gamma: 0});
  protected readonly location = signal<{latitude: number, longtitude: number, accurrency: number}>({latitude: 0, longtitude: 0, accurrency: 0});

  ngOnInit(): void {
    Motion.addListener('orientation', (event) => {
      const {alpha, beta, gamma} = event;
      this.position.set({
        alpha, beta, gamma
      });

      //ou tout simplement - si ça marche bien
      //this.postion.set(event);
    });

    
  }

  async handleTakePicture() {
    const result = await Camera.takePhoto({
      quality: 90,
      includeMetadata: true,
    });
    this.imgUrl.set(result.webPath);
  }
}
