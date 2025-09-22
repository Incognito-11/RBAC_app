import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/app/core/services/api.service';

interface LogEntry {
  id: number;
  timestamp: string;
  action: string;
}

@Component({
  selector: 'app-view-logs',
  templateUrl: './view-logs.component.html',
  styleUrls: ['./view-logs.component.css'],
})
export class ViewLogsComponent implements OnInit {
  logs: LogEntry[] = [];
  filteredLogs: LogEntry[] = [];
  loading = false;
  errorMessage: string | null = null;
  searchTerm: string = '';

  constructor(private apiService: ApiService) {}

  ngOnInit():void {
    this.fetchLogs();
  }
  fetchLogs():void{
    this.loading=true;
    this.errorMessage=null;
    this.apiService.get<LogEntry[]>('logs').subscribe({
      next:(data)=>{
        this.logs=data;
        this.applyFilter(); // Apply filter initially
        this.loading=false;
      },
      error:(error:HttpErrorResponse)=>{
        this.errorMessage=error.message;
        this.loading=false;
      }
    });
  }
  applyFilter():void{
    if(!this.searchTerm){
      this.filteredLogs = [...this.logs];
    } else {
      const term = this.searchTerm.toLowerCase();
      this.filteredLogs = this.logs.filter(log =>
        log.action.toLowerCase().includes(term) ||
        log.timestamp.toLowerCase().includes(term)
      );
    }
  }
}
