import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NavbarComponent } from './common/navbar/navbar.component';
import { FooterComponent } from './common/footer/footer.component';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { CapabilitiesComponent } from './pages/capabilities/capabilities.component';
import { ContactComponent } from './pages/contact/contact.component';
import { BusinessComponent } from './pages/business/business.component';
import { VeerenterComponent } from './pages/veerenter/veerenter.component';
import { MayurenterComponent } from './pages/mayurenter/mayurenter.component';
import { ProductComponent } from './pages/product/product.component';
import { RecaptchaModule } from 'ng-recaptcha';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FooterComponent,
    HomeComponent,
    AboutComponent,
    CapabilitiesComponent,
    ContactComponent,
    BusinessComponent,
    VeerenterComponent,
    MayurenterComponent,
    ProductComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    RecaptchaModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
