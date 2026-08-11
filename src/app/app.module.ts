import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from "@angular/common/http";

import { AppRoutingModule } from "./app-routing.module";
import { AppComponent } from "./app.component";
import { LoginComponent } from "./features/login/login.component";
import { DashboardComponent } from "./features/dashboard/dashboard.component";

import { AppHeaderComponent } from "./features/dashboard/components/app-header/app-header.component";
import { TopNavComponent } from "./features/dashboard/components/top-nav/top-nav.component";
import { NavDropdownComponent } from "./features/dashboard/components/nav-dropdown/nav-dropdown.component";
import { IconMenuComponent } from "./features/dashboard/components/icon-menu/icon-menu.component";
import { StatCardComponent } from "./features/dashboard/components/stat-card/stat-card.component";
import { IndiaZoneMapComponent } from "./features/dashboard/components/india-zone-map/india-zone-map.component";
import { LandAssetChartComponent } from "./features/dashboard/components/land-asset-chart/land-asset-chart.component";

import { AuthInterceptor } from "./core/interceptors/auth.interceptor";
import { ErrorInterceptor } from "./core/interceptors/error.interceptor";
import { provideAnimationsAsync } from "@angular/platform-browser/animations/async";
import { MatTooltipModule } from "@angular/material/tooltip";
import { MatDialogModule } from "@angular/material/dialog";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatIconModule } from "@angular/material/icon";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatNativeDateModule } from "@angular/material/core";
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatButtonModule } from "@angular/material/button";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { UpdateProfileDialogComponent } from "./features/dashboard/components/update-profile-dialog/update-profile-dialog.component";
import { UpdatePasswordDialogComponent } from "./features/dashboard/components/update-password-dialog/update-password-dialog.component";
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { MatPaginatorModule } from '@angular/material/paginator';
import { InactiveLandCustodiansComponent } from "./features/dashboard/components/inactive-land-custodians/inactive-land-custodians.component";
import { LandHoldingsStatusComponent } from "./features/dashboard/components/land-holdings-status/land-holdings-status.component";
import { MatSelectModule } from "@angular/material/select";
import { MatChipsModule } from "@angular/material/chips";
 import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { LandHoldingDetailsComponent } from "./features/dashboard/components/land-holding-details/land-holding-details.component";
import { MatRadioModule } from '@angular/material/radio';
import { MatCardModule } from '@angular/material/card';
import { LandHoldingsSummaryComponent } from "./features/dashboard/components/land-holdings-summary/land-holdings-summary.component";
import { UserFeedbackReportComponent } from "./features/dashboard/components/user-feedback-report/user-feedback-report.component";
import { LandHoldingsSummaryDetailsComponent } from "./features/dashboard/components/land-holdings-summary-details/land-holdings-summary-details.component";
import { MapHrmsIdComponent } from "./features/dashboard/components/map-hrms-id/map-hrms-id.component";
import { AddPermissionComponent } from "./features/dashboard/components/add-permission/add-permission.component";
import { MatCheckboxModule } from '@angular/material/checkbox';
import { RolesPermissionComponent } from "./features/dashboard/components/roles-permission/roles-permission.component";
import { FaqPageComponent } from "./features/dashboard/components/faq-page/faq-page.component";
import { MatExpansionModule } from '@angular/material/expansion';
import { FlowManualComponent } from "./features/dashboard/components/flow-manual/flow-manual.component";
import { MessageCenterInboxComponent } from "./features/dashboard/components/message-center-inbox/message-center-inbox.component";
import { MsgcenterComposeMessageComponent } from "./features/dashboard/components/msgcenter-compose-message/msgcenter-compose-message.component";
import { MsgcenterStaticsMessageComponent } from "./features/dashboard/components/msgcenter-statics-message/msgcenter-statics-message.component";
import { MessageBodyDialogComponent } from "./features/dashboard/components/message-body-dialog/message-body-dialog.component";
import { ListOfSuggestionsDialogComponent } from "./features/dashboard/components/list-of-suggestions-dialog/list-of-suggestions-dialog.component";
import { OtpAuthenticationDialogComponent } from "./features/dashboard/components/otp-authentication-dialog/otp-authentication-dialog.component";
import { ToastrModule } from 'ngx-toastr';
import { ForgotPasswordDialogComponent } from "./features/dashboard/components/forgot-password-dialog/forgot-password-dialog.component";
@NgModule({ declarations: [
        AppComponent,
        LoginComponent,
        DashboardComponent,
        AppHeaderComponent,
        TopNavComponent,
        NavDropdownComponent,
        IconMenuComponent,
        StatCardComponent,
        IndiaZoneMapComponent,
        LandAssetChartComponent,
        UpdateProfileDialogComponent,
        UpdatePasswordDialogComponent,
        InactiveLandCustodiansComponent,
        LandHoldingsStatusComponent,
        LandHoldingDetailsComponent,
        LandHoldingsSummaryComponent,
        UserFeedbackReportComponent,
        LandHoldingsSummaryDetailsComponent,
        MapHrmsIdComponent,
        AddPermissionComponent,
        RolesPermissionComponent,
        FaqPageComponent,
        FlowManualComponent,
        MessageCenterInboxComponent,
        MsgcenterComposeMessageComponent,
        MsgcenterStaticsMessageComponent,
        MessageBodyDialogComponent,
        ListOfSuggestionsDialogComponent,
        OtpAuthenticationDialogComponent,
        ForgotPasswordDialogComponent
    ],
    bootstrap: [AppComponent],
     imports: [BrowserModule,
        AppRoutingModule,
        FormsModule,
        ReactiveFormsModule,
        // Angular Material Modules
        MatButtonModule,
        MatCardModule,
        MatAutocompleteModule,
        MatCheckboxModule,
        MatChipsModule,
        MatDatepickerModule,
        MatDialogModule,
        MatExpansionModule,
        MatFormFieldModule,
        MatIconModule,
        MatInputModule,
        MatNativeDateModule,
        MatPaginatorModule,
        MatProgressSpinnerModule,
        MatRadioModule,
        MatSelectModule,
        MatSortModule,
        MatTableModule,
        BrowserAnimationsModule,
        ToastrModule.forRoot({
      positionClass: 'toast-top-right',
      timeOut: 3000, 
      closeButton: true,
      progressBar: true,
    }),
        MatTooltipModule], providers: [
        { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
        { provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptor, multi: true },
        provideAnimationsAsync(),
        provideHttpClient(withInterceptorsFromDi())
    ] })
export class AppModule {}
