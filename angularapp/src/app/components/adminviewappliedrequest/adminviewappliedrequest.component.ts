import { Component, OnInit } from '@angular/core';
import { CookingClassRequest } from 'src/app/models/cooking-class-request.model';
import { CookingClassService } from 'src/app/services/cooking-class.service';
import { ActionCellRendererComponent } from '../action-cell-renderer/action-cell-renderer.component';
 
@Component({
  selector: 'app-adminviewappliedrequest',
  templateUrl: './adminviewappliedrequest.component.html',
  styleUrls: ['./adminviewappliedrequest.component.css'],
})
 
 
export class AdminviewappliedrequestComponent implements OnInit {
 
  filterStatus: string = 'All';
  classRequests: CookingClassRequest[] = [];
  public gridOptions: any;
  frameworkComponents:any;
 
  constructor(private cookingrequest: CookingClassService) {
    this.frameworkComponents = {
      actionCellRenderer: ActionCellRendererComponent
    };
    this.gridOptions = {
      context: { componentParent: this }
    }
   }
 
  columnDefs = [
    { headerName: 'S.No.', valueGetter: 'node.rowIndex + 1', width: 80 },
    { headerName: 'Request Date', field: 'RequestDate', flex: 1 },
    { headerName: 'Dietary Preferences', field: 'DietaryPreferences', flex: 1 },
    { headerName: 'Cooking Goals', field: 'CookingGoals', flex: 1 },
    { headerName: 'Comments', field: 'Comments', flex: 1 },
    { headerName: 'Status', field: 'Status', flex: 1 },
    {
      headerName: 'Action',
      field: 'action',
      cellRenderer: 'actionCellRenderer',
      width: 180
    }
  ];
 
 
  ngOnInit(): void {
    this.cookingrequest.getAllCookingRequests().subscribe(res => this.classRequests = res);
  }
 
  get filteredRequests(): CookingClassRequest[] {
    return this.classRequests.filter(req =>
      this.filterStatus === 'All' || req.Status === this.filterStatus
    );
  }
 
  onFilterChange(): void {
    // Triggered by dropdown change
  }
 
  approveRequest(id: number): void {
    const req = this.classRequests.find(r => r.CookingClassRequestId === id);
    if (req && req.Status === 'Pending') {
      req.Status = 'Approved';
      this.cookingrequest.updateCookingClassRequest(String(id), req).subscribe(() => req.Status = 'Approved');
    }
  }
 
  rejectRequest(id: number): void {
    const req = this.classRequests.find(r => r.CookingClassRequestId === id);
    if (req && req.Status === 'Pending') {
      req.Status = 'Rejected';
      this.cookingrequest.updateCookingClassRequest(String(id), req).subscribe(() => req.Status = 'Rejected');
    }
  }
 
  // onCellClicked(event: any): void {
  //   if (event.colDef.headerName === 'Action') {
  //     const id = event.data.CookingClassRequestId;
  //     const target = event.event.target;
 
  //     if (target.classList.contains('btn-approve')) {
  //       this.approveRequest(id);
  //     } else if (target.classList.contains('btn-reject')) {
  //       this.rejectRequest(id);
  //     }
  //   }
  // }
 
  onCellClicked(event:any):void {
    if(event.colDef.headerName === 'Action') {
      if(event.event.target.classList.contains('btn-approve')){
        this.approveRequest(event.data.CookingClassRequestId);
      } else if(event.event.target.classList.contains('btn-reject')){
        this.rejectRequest(event.data.CookingClassId);
      }
    }
  }
}