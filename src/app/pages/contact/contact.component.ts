import { Component } from '@angular/core';
import emailjs from '@emailjs/browser';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {

  captchaVerified = false;

  onCaptchaResolved(token: string | null) {
    this.captchaVerified = !!token;
  }

  sendEmail(event: Event) {
    event.preventDefault();

    if (!this.captchaVerified) {
      alert('Please verify CAPTCHA');
      return;
    }

    emailjs.sendForm(
      'service_7ugy8vj',
      'template_p367rob',
      event.target as HTMLFormElement,
      '_iV-VaDzP7_2BoTII'
    ).then(
      () => {
        alert('Enquiry sent successfully!');
        (event.target as HTMLFormElement).reset();
        this.captchaVerified = false;
      },
      (error) => {
        console.error('FAILED...', error);
        alert('Failed to send enquiry.');
      }
    );
  }

  constructor() { }

  ngOnInit(): void {

  }

}
