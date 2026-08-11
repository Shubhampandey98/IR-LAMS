import { Component, Inject } from "@angular/core";
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
export interface Role {
  id: string;
  label: string;
}

export interface AddPermissionDialogData {
  permissionName?: string; // pre-fill when editing an existing permission
  active?: boolean; // pre-fill the status toggle when editing
  selectedRoleIds?: string[]; // pre-checked roles when editing
  roles?: Role[]; // full role list; falls back to DEFAULT_ROLES below if omitted
}
const DEFAULT_ROLES: Role[] = [
  { id: "ADEN", label: "ADEN" },
  { id: "ADEN_ESTATE", label: "ADEN/Estate" },
  { id: "ADEN_G", label: "ADEN/G" },
  { id: "ADEN_LAND", label: "ADEN/Land" },
  { id: "ADFM", label: "ADFM" },
  { id: "ADRM", label: "ADRM" },
  { id: "ADRM_INFRA", label: "ADRM/Infra" },
  { id: "AEE_G", label: "AEE(G)" },
  { id: "AFA_SR_AFA", label: "AFA/Sr.AFA" },
  { id: "AGM", label: "AGM" },
  { id: "AUDITORHQ", label: "AuditorHQ" },
  { id: "AXEN", label: "AXEN" },
  { id: "AXEN_LAND", label: "AXEN/Land" },
  { id: "AXEN_XEN_BRIDGE", label: "AXEN/XEN/Bridge" },
  { id: "BSIS_ADMIN", label: "BSIS Admin" },
  { id: "CBE", label: "CBE" },
  { id: "CCM", label: "CCM" },
  { id: "CE_HQ", label: "CE/HQ" },
  { id: "CE_MRTS", label: "CE/MRTS" },
  { id: "CEE", label: "CEE" },
  { id: "CEG", label: "CEG" },
  { id: "CEGE", label: "CEGE" },
  { id: "CELM", label: "CELM" },
  { id: "CESE", label: "CESE" },
  { id: "CME", label: "CME" },
  { id: "COM", label: "COM" },
  { id: "CRIS_LAND_ADMIN", label: "CRIS Land Admin" },
  { id: "CSTE", label: "CSTE" },
  { id: "CVO_E_M", label: "CVO(E&M)" },
  { id: "DEE_G", label: "DEE(G)" },
  { id: "DEN_G", label: "DEN/G" },
  { id: "DEN_LAND", label: "DEN/Land" },
  { id: "DEN_SR_DEN", label: "DEN/Sr.DEN" },
  { id: "DEN_SR_DEN_ESTATE", label: "DEN/Sr.DEN/Estate" },
  { id: "DEN_SR_DEN_HQ", label: "DEN/Sr.DEN/HQ" },
  { id: "DFM", label: "DFM" },
  { id: "DGM_LAW", label: "DGM/Law" },
  { id: "DIR_LA", label: "DIR/LA" },
  { id: "DRM", label: "DRM" },
  { id: "DY_CE_LAND", label: "Dy. CE/Land" },
  { id: "DY_FA", label: "Dy. FA" },
  { id: "DY_CE_BRIDGE", label: "Dy.CE/Bridge" },
  { id: "DY_CVO_A_P", label: "Dy.CVO/A&P" },
  { id: "DY_CVO_ENGG", label: "Dy.CVO/Engg." },
  { id: "DY_CE", label: "DY/CE" },
  { id: "ED_L_A", label: "ED/L&A" },
  { id: "FA_CAO", label: "FA&CAO" },
  { id: "GM", label: "GM" },
  { id: "LAND_ADMIN_DIV", label: "Land Admin Div" },
  { id: "LAND_ADMIN_PU", label: "Land Admin PU" },
  { id: "LAND_ADMIN_RLY", label: "Land Admin Rly" },
  { id: "LAND_CO_ADMIN_DIV", label: "Land Co Admin Div" },
  { id: "LAND_CO_ADMIN_PU", label: "Land Co Admin PU" },
  { id: "LAND_CO_ADMIN_RLY", label: "Land Co Admin Rly" },
  { id: "MO_ENGG_HQ", label: "MO ENGG HQ" },
  { id: "MO_ENGG_PU", label: "MO ENGG PU" },
  { id: "MO_JE_ENGG_DIV", label: "MO JE ENGG DIV" },
  { id: "MO_JE_ENGG_PU", label: "MO JE ENGG PU" },
  { id: "MO_JE_HORTICULTURE_DIV", label: "MO JE HORTICULTURE DIV" },
  { id: "MO_SSE_ENGG_DIV", label: "MO SSE ENGG DIV" },
  { id: "MO_SSE_HORTICULTURE_DIV", label: "MO SSE HORTICULTURE DIV" },
  { id: "MO_SSE_HORTICULTURE_PU", label: "MO SSE HORTICULTURE PU" },
  { id: "MO_SSE_SANITATION_DIV", label: "MO SSE SANITATION DIV" },
  { id: "MO_SSE_SANITATION_PU", label: "MO SSE SANITATION PU" },
  { id: "PARTY", label: "Party" },
  { id: "PCCM", label: "PCCM" },
  { id: "PCE", label: "PCE" },
  { id: "PCOM", label: "PCOM" },
  { id: "QUARTER_OCCUPANT", label: "Quarter Occupant" },
  { id: "RB_VIEWER", label: "RB_VIEWER" },
  { id: "SDGM", label: "SDGM" },
  { id: "SO_FINANCE", label: "SO Finance" },
  { id: "SO_FINANCE_HQ", label: "SO Finance (HQ)" },
  { id: "SR_DCM", label: "Sr.DCM" },
  { id: "SR_DEE", label: "Sr.DEE" },
  { id: "SR_DEE_TRD", label: "Sr.DEE/TRD" },
  { id: "SR_DEN_CO", label: "Sr.DEN(Co)" },
  { id: "SR_DEE_G", label: "Sr.DEE(G)" },
  { id: "SR_DFM", label: "Sr.DFM" },
  { id: "SR_DME", label: "Sr.DME" },
  { id: "SR_DOM", label: "Sr.DOM" },
  { id: "SR_DSTE", label: "Sr.DSTE" },
  { id: "SSE", label: "SSE" },
  { id: "SSE_BRIDGE", label: "SSE/Bridge" },
  { id: "SSE_DRG", label: "SSE/Drg" },
  { id: "SSE_DRG_G", label: "SSE/DRG(G)" },
  { id: "SSE_G", label: "SSE/G" },
  { id: "SSE_LAND", label: "SSE/Land" },
  { id: "SSE_LAND_HQ", label: "SSE/Land (HQ)" },
  { id: "SSE_PWAY", label: "SSE/Pway" },
  { id: "SSE_S_T", label: "SSE/S&T" },
  { id: "SSE_TRD", label: "SSE/TRD" },
  { id: "SSE_WORKS", label: "SSE/Works" },
  { id: "SSE_WORKS_NON_SECTIONAL", label: "SSE/Works (Non-Sectional)" },
  { id: "XEN", label: "XEN" },
  { id: "XEN_LAND", label: "XEN/Land" },
];
@Component({
  selector: "app-add-permission",
  standalone: false,
  templateUrl: "./add-permission.component.html",
  styleUrl: "./add-permission.component.scss",
})
export class AddPermissionComponent {
  form!: FormGroup;
  roles: Role[] = [];
  filteredRoles: Role[] = [];

  roleSearch = "";
  selectedRoleIds = new Set<string>();

  saving = false;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<AddPermissionComponent>,
    @Inject(MAT_DIALOG_DATA) public data: AddPermissionDialogData,
  ) {}

  ngOnInit(): void {
    this.roles = this.data?.roles?.length ? this.data.roles : DEFAULT_ROLES;
    this.filteredRoles = this.roles;

    (this.data?.selectedRoleIds ?? []).forEach((id) =>
      this.selectedRoleIds.add(id),
    );

    this.form = this.fb.group({
      permission: [this.data?.permissionName ?? "", [Validators.required]],
      active: [this.data?.active ?? true],
      roles: [Array.from(this.selectedRoleIds), Validators.required],
    });
  }

  get selectedCount(): number {
    return this.selectedRoleIds.size;
  }

  isChecked(roleId: string): boolean {
    return this.selectedRoleIds.has(roleId);
  }

  toggleRole(roleId: string): void {
    if (this.selectedRoleIds.has(roleId)) {
      this.selectedRoleIds.delete(roleId);
    } else {
      this.selectedRoleIds.add(roleId);
    }
    this.form.get("roles")?.setValue(Array.from(this.selectedRoleIds));
    this.form.get("roles")?.markAsTouched();
    this.form.get("roles")?.updateValueAndValidity();
  }

  onRoleSearchChange(value: string): void {
    this.roleSearch = value;
    const term = value.trim().toLowerCase();
    this.filteredRoles = term
      ? this.roles.filter((r) => r.label.toLowerCase().includes(term))
      : this.roles;
  }

  toggleActive(): void {
    this.form.get("active")?.setValue(!this.form.get("active")?.value);
  }

  onSave(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving = true;
    const payload = {
      permission: this.form.get("permission")?.value,
      active: this.form.get("active")?.value,
      roleIds: Array.from(this.selectedRoleIds),
    };

    // Replace with your actual service call, e.g.:
    // this.permissionService.savePermission(payload).subscribe({
    //   next: (res) => { this.saving = false; this.dialogRef.close(res); },
    //   error: () => this.saving = false,
    // });

    setTimeout(() => {
      this.saving = false;
      this.dialogRef.close(payload); // demo placeholder
    }, 800);
  }

  close(): void {
    this.dialogRef.close();
  }
}
