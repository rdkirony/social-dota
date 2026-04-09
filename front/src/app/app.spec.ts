import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideCore } from './core/core.providers';
import { App } from './app';

describe('App', () => {
  it('should render the root shell', () => {
    TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([]), ...provideCore()]
    });

    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('app-shell')).not.toBeNull();
  });
});
