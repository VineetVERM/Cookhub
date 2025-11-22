import { Component, OnInit } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';

@Component({
  selector: 'app-action-cell-renderer',
  templateUrl: './action-cell-renderer.component.html',
  styleUrls: ['./action-cell-renderer.component.css'],
  styles: [`
    button {
      margin-right: 5px;
      padding: 4px 8px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
    .btn-approve {
      background-color: #4CAF50;
      color: white;
    }
    .btn-reject {
      background-color: #f44336;
      color: white;
    }
  `]
})

export class ActionCellRendererComponent implements ICellRendererAngularComp {

  params:any;

  agInit(params: ICellRendererParams): void {
    this.params = params;
  }
  
  refresh(params: ICellRendererParams): boolean {
    this.params = params;
    return true;
  }

  onApprove(e:Event){
    e.stopPropagation();
    
    this.params.context.componentParent.approveRequest(this.params.data.CookingClassRequestId);
  }

  onReject(e:Event){
    e.stopPropagation();

    this.params.context.componentParent.rejectRequest(this.params.data.CookingClassRequestId);
  }

}
