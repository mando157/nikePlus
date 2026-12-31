import { Component, inject, signal, viewChildren } from '@angular/core';
import { GlobalService } from '../../services/global-service';

@Component({
  imports: [],
  selector: 'app-header',
  styleUrl: './header.component.scss',
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  public globalService = inject(GlobalService);

  public currentPage = signal(1);

  nextPage() {
    const pages = this.globalService.pages;

    const currentIndex = pages.findIndex(
      page => page.id === this.currentPage()
    );

    this.currentPage.update((val: any) => {
      if (this.currentPage() == pages.length) {
        val = 1;
      } else {
        val = pages[currentIndex + 1].id;
      }
      return val;
    });

    pages.forEach((page) => {
      if (page.id == this.currentPage()) {
        this.changeTheme(page.colors.primary, page.colors.secondary)
      }
    })

  }

  prevPage() {
    const pages = this.globalService.pages;

    const currentIndex = pages.findIndex(
      page => page.id === this.currentPage()
    );

    this.currentPage.update((val: any) => {
      if (this.currentPage() == 1) {
        val = pages.length;
      } else {
        val = pages[currentIndex - 1].id;
      }
      return val;
    });

    pages.forEach((page) => {
      if (page.id == this.currentPage()) {
        this.changeTheme(page.colors.primary, page.colors.secondary)
      }
    })

  }

  changeTheme(mainColor: string, secColor: string) {
    document.documentElement.style.setProperty("--main-color", `${mainColor}`);
    document.documentElement.style.setProperty("--sec-color", `${secColor}`);
  }
}
