import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './features/login/login.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { AuthGuard } from './core/guards/auth.guard';
import { TopNavComponent } from './features/dashboard/components/top-nav/top-nav.component';
import { InactiveLandCustodiansComponent } from './features/dashboard/components/inactive-land-custodians/inactive-land-custodians.component';
import { LandHoldingsStatusComponent } from './features/dashboard/components/land-holdings-status/land-holdings-status.component';
import { LandHoldingsSummaryComponent } from './features/dashboard/components/land-holdings-summary/land-holdings-summary.component';
import { UserFeedbackReportComponent } from './features/dashboard/components/user-feedback-report/user-feedback-report.component';
import { RolesPermissionComponent } from './features/dashboard/components/roles-permission/roles-permission.component';
import { FaqPageComponent } from './features/dashboard/components/faq-page/faq-page.component';
import { FlowManualComponent } from './features/dashboard/components/flow-manual/flow-manual.component';
import { MessageCenterInboxComponent } from './features/dashboard/components/message-center-inbox/message-center-inbox.component';
import { MsgcenterComposeMessageComponent } from './features/dashboard/components/msgcenter-compose-message/msgcenter-compose-message.component';
import { MsgcenterStaticsMessageComponent } from './features/dashboard/components/msgcenter-statics-message/msgcenter-statics-message.component';

const routes: Routes = [
   // Default Route
  {
    path: 's',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  // Public Routes
  {
    path: 'login',
    component: LoginComponent,
    title: 'Login | IR-LAMS'
  },

  // Protected Routes
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthGuard],
    title: 'Dashboard | IR-LAMS'
  },

  {
    path: 'land',
    canActivate: [AuthGuard],
    children: [
      {
        path: 'inactive-land-custodian',
        component: InactiveLandCustodiansComponent,
        title: 'Inactive Land Custodians | IR-LAMS'
      },
       {
        path: 'land_holding_custom_report',
        component: LandHoldingsStatusComponent,
        title: 'Land Holding Status | IR-LAMS'
      },
       {
        path: 'land_holding_summary_report_details',
        component: LandHoldingsStatusComponent,
        title: 'Land Holding Status details | IR-LAMS'
      },
       {
        path: 'land_holding_summary_report',
        component: LandHoldingsSummaryComponent,
        title: 'Land Holding Summary Report | IR-LAMS'
      },
       {
        path: 'lams_feedback_report',
        component: UserFeedbackReportComponent,
        title: 'User Feedback Report | IR-LAMS'
      }
    ]
  },
  {
    path: 'admin',
    canActivate: [AuthGuard],
    children: [
      {
        path: 'rolepermission',
        component: RolesPermissionComponent,
        title: 'Roles Permission| IR-LAMS'
      },
    ]
  },
    {
    path: 'help',
    canActivate: [AuthGuard],
    children: [
      {
        path: 'faq',
        component: FaqPageComponent,
        title: 'Frequently Asked Question| IR-LAMS'
      },
      {
        path: 'flow_manual',
        component: FlowManualComponent,
        title: 'Frequently Asked Question| IR-LAMS'
      },
      {
        path: 'msgCenter',
       children: [
      {
        path: '',
        component: MessageCenterInboxComponent,
        title: 'Message Center Inbox | IR-LAMS'
      },
      {
        path: 'compose',
        component: MsgcenterComposeMessageComponent,
        title: 'Compose Message | IR-LAMS'
      },
      {
        path: 'statics',
        component: MsgcenterStaticsMessageComponent,
        title: 'Statics Message | IR-LAMS'
      }
    ]
      },
    ]
  },
  // 404 Route
  {
    path: '**',
    redirectTo: 'login'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
